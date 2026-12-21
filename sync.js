'use strict';

// Lớp đồng bộ kho câu hỏi chung & hiện diện thành viên qua Firebase Realtime Database.
// - Tách biệt hoàn toàn: kho câu hỏi dùng chung (added + edits) và danh sách thành viên (presence)
//   nằm trên Firebase; tiến độ cá nhân (Đã thuộc, Đã lưu) lưu cục bộ ở main.js.
// - Nếu chưa điền FIREBASE_CONFIG.databaseURL, tự động chạy chế độ cục bộ (local fallback).

const Sync = (() => {
  let dbRef = null;
  let roomRef = null;
  let addedRef = null;
  let editsRef = null;
  let presenceRef = null;
  let myPresenceRef = null;
  let connRef = null;
  let onDataCb = null;
  let onStatusCb = null;
  let onPresenceCb = null;
  let currentRoomId = '';
  let currentClientId = '';
  let currentMeta = { name: '', section: '' };
  let state = 'local'; // 'local' | 'connecting' | 'online' | 'offline' | 'error'
  let readyAdded = false;
  let readyEdits = false;
  let lastError = '';
  let cacheData = { added: {}, edits: {} };
  let isConnected = false;

  // Hàm băm xác định (pure JS, hoạt động giống hệt nhau trên cả HTTPS, localhost lẫn file://)
  // biến mã phòng thành khóa hợp lệ cho Firebase RTDB dạng r_<16 ký tự hex>.
  function hashRoomCode(code) {
    const clean = String(code || '').trim().toLowerCase();
    if (!clean) return '';
    let h1 = 0xdeadbeef ^ clean.length;
    let h2 = 0x41c6ce57 ^ clean.length;
    for (let i = 0; i < clean.length; i++) {
      const ch = clean.charCodeAt(i);
      h1 = Math.imul(h1 ^ ch, 2654435761);
      h2 = Math.imul(h2 ^ ch, 1597334677);
    }
    h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
    h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
    const hex = (n) => (n >>> 0).toString(16).padStart(8, '0');
    return 'r_' + hex(h1) + hex(h2);
  }

  function isConfigured() {
    const cfg = window.FIREBASE_CONFIG;
    return !!(cfg && typeof cfg.databaseURL === 'string' && cfg.databaseURL.trim() && window.firebase);
  }

  function setStatus(next, err = '') {
    state = next;
    lastError = err;
    if (onStatusCb) onStatusCb(state, lastError);
  }

  function ensureFirebase() {
    if (!isConfigured()) return false;
    if (dbRef) return true;
    try {
      if (!firebase.apps.length) firebase.initializeApp(window.FIREBASE_CONFIG);
      dbRef = firebase.database();
      connRef = dbRef.ref('.info/connected');
      connRef.on('value', (snap) => {
        isConnected = snap.val() === true;
        if (!currentRoomId) return;
        if (isConnected) {
          setStatus('online');
          writeOnlinePresence();
        } else if (state !== 'error') {
          setStatus('offline');
        }
      });
      return true;
    } catch (e) {
      setStatus('error', e?.message || 'Lỗi khởi tạo Firebase');
      return false;
    }
  }

  function writeOnlinePresence() {
    if (!myPresenceRef || !isConnected) return;
    const ts = firebase.database.ServerValue.TIMESTAMP;
    const payload = {
      name: String(currentMeta.name || 'Thành viên').slice(0, 32),
      section: String(currentMeta.section || '').slice(0, 24),
      online: true,
      lastSeen: ts
    };
    myPresenceRef.onDisconnect().update({ online: false, lastSeen: ts }).catch(() => {});
    myPresenceRef.set(payload).catch((err) => {
      if (onPresenceCb) onPresenceCb(null, err?.code === 'PERMISSION_DENIED' ? 'PERMISSION_DENIED' : (err?.message || 'Lỗi ghi hiện diện'));
    });
  }

  function detach() {
    if (myPresenceRef) {
      try {
        myPresenceRef.onDisconnect().cancel().catch(() => {});
        myPresenceRef.update({ online: false, lastSeen: firebase.database.ServerValue.TIMESTAMP }).catch(() => {});
      } catch {}
      myPresenceRef = null;
    }
    if (addedRef) { addedRef.off(); addedRef = null; }
    if (editsRef) { editsRef.off(); editsRef = null; }
    if (presenceRef) { presenceRef.off(); presenceRef = null; }
    roomRef = null;
    currentRoomId = '';
    readyAdded = false;
    readyEdits = false;
    cacheData = { added: {}, edits: {} };
  }

  function emitData(isFirst) {
    if (onDataCb) onDataCb({ added: cacheData.added, edits: cacheData.edits }, isFirst);
  }

  function connect(roomCode, { onData, onStatus, onPresence, clientId, meta }) {
    onDataCb = onData;
    onStatusCb = onStatus;
    onPresenceCb = onPresence;
    detach();

    const roomId = hashRoomCode(roomCode);
    if (!isConfigured()) {
      setStatus('local', 'Chưa cấu hình Firebase');
      return false;
    }
    if (!roomId) {
      setStatus('local', 'Chưa nhập mã phòng');
      return false;
    }
    if (!ensureFirebase()) return false;

    currentRoomId = roomId;
    currentClientId = String(clientId || '').replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 40) || ('c_' + Date.now().toString(36));
    if (meta) currentMeta = { ...currentMeta, ...meta };

    setStatus('connecting');
    roomRef = dbRef.ref('rooms/' + roomId);
    addedRef = roomRef.child('added');
    editsRef = roomRef.child('edits');
    presenceRef = roomRef.child('presence');
    myPresenceRef = presenceRef.child(currentClientId);

    const onDbErr = (err) => {
      const msg = err?.code === 'PERMISSION_DENIED'
        ? 'Bị từ chối quyền truy cập Firebase Rules'
        : (err?.message || 'Không thể đọc dữ liệu từ Firebase');
      setStatus('error', msg);
    };

    addedRef.on('value', (snap) => {
      const val = snap.val();
      cacheData.added = val && typeof val === 'object' ? val : {};
      const wasReady = readyAdded && readyEdits;
      readyAdded = true;
      setStatus('online');
      if (readyEdits) emitData(!wasReady);
    }, onDbErr);

    editsRef.on('value', (snap) => {
      const val = snap.val();
      cacheData.edits = val && typeof val === 'object' ? val : {};
      const wasReady = readyAdded && readyEdits;
      readyEdits = true;
      setStatus('online');
      if (readyAdded) emitData(!wasReady);
    }, onDbErr);

    presenceRef.on('value', (snap) => {
      const val = snap.val();
      const map = val && typeof val === 'object' ? val : {};
      if (onPresenceCb) onPresenceCb(map, '');
    }, (err) => {
      if (onPresenceCb) {
        onPresenceCb(null, err?.code === 'PERMISSION_DENIED' ? 'PERMISSION_DENIED' : (err?.message || 'Không đọc được danh sách thành viên'));
      }
    });

    if (isConnected) writeOnlinePresence();
    return true;
  }

  function updatePresence(meta) {
    currentMeta = { ...currentMeta, ...meta };
    writeOnlinePresence();
  }

  // Ghi/cập nhật 1 câu hỏi mới thêm (added)
  async function saveAdded(item) {
    if (!roomRef) return false;
    const key = 'q_' + item.id;
    await roomRef.child('added/' + key).set(cleanObject(item));
    return true;
  }

  // Ghi nhiều câu hỏi mới cùng lúc (dùng cho Nhập JSON)
  async function saveAddedBatch(items) {
    if (!roomRef || !items.length) return false;
    const updates = {};
    for (const item of items) {
      updates['added/q_' + item.id] = cleanObject(item);
    }
    await roomRef.update(updates);
    return true;
  }

  // Cập nhật các trường của 1 câu đã thêm (sửa nội dung / đưa vào thùng rác / khôi phục)
  async function patchAdded(id, props) {
    if (!roomRef) return false;
    await roomRef.child('added/q_' + id).update(cleanObject(props));
    return true;
  }

  // Ghi bản chỉnh sửa/ẩn cho 1 trong 136 câu gốc (không làm mất BANK.items)
  async function patchOriginal(id, props) {
    if (!roomRef) return false;
    await roomRef.child('edits/q_' + id).update(cleanObject(props));
    return true;
  }

  // Khôi phục 1 câu gốc về đúng nguyên bản trong bank.js
  async function resetOriginal(id) {
    if (!roomRef) return false;
    await roomRef.child('edits/q_' + id).remove();
    return true;
  }

  // Firebase RTDB không chấp nhận giá trị undefined
  function cleanObject(obj) {
    const out = {};
    for (const [k, v] of Object.entries(obj)) {
      if (v !== undefined) out[k] = v;
    }
    return out;
  }

  return {
    isConfigured,
    connect,
    disconnect: () => { detach(); setStatus('local'); },
    updatePresence,
    saveAdded,
    saveAddedBatch,
    patchAdded,
    patchOriginal,
    resetOriginal,
    getState: () => ({ state, lastError, roomId: currentRoomId, configured: isConfigured() })
  };
})();

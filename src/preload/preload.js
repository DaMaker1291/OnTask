'use strict';
const { contextBridge, ipcRenderer } = require('electron');

const METHODS = [
  'getSnapshot', 'createSetupCode', 'completeSetup', 'startSample', 'resetSample', 'verifyUnlockCode', 'cancelEarlyExit', 'unlockTeacher', 'lockTeacher',
  'updatePreferences', 'applyRestrictions', 'addBlockedSite', 'saveAssignment', 'deleteAssignment', 'setStepDone', 'setLearnDone', 'setSelfTaskDone', 'saveWeeklyCheck',
  'addCard', 'updateCard', 'deleteCard', 'reviewCard', 'resolveMistake', 'setCardConfusing', 'resolveReteach', 'submitWork', 'markSubmission', 'addHelpRequest', 'resolveHelp',
  'startSession', 'finishSession', 'openAllowedApp', 'recordBlockedSite', 'clearWarning', 'exportPack', 'importPack', 'saveResource', 'openExternal', 'saveSubmissionFile',
  'startLesson', 'submitLessonAnswer', 'advanceLesson', 'finishLesson', 'saveLesson', 'deleteLesson', 'importLessonFile',
  'startMockPaper', 'submitMockAnswer', 'advanceMock', 'finishMockPaper',
  'savePlannerTimetable', 'togglePlannerTopic', 'completePlannerBlock', 'missPlannerBlock', 'markWhiteboard',
  'saveAiConfig', 'testAiConfig', 'saveLocalReaderConfig', 'testLocalReaderConfig', 'saveGroqConfig', 'testGroqKey',
  'pastPapersGetState', 'pastPapersChooseFolder', 'pastPapersListFolder', 'pastPapersScanFolder', 'pastPapersReadPdf', 'pastPapersSuggestMatch', 'pastPapersMark', 'pastPapersSaveAttempt', 'pastPapersListAttempts', 'pastPapersGetAttempt'
];
const api = {};
METHODS.forEach((method) => {
  api[method] = async (...args) => {
    const res = await ipcRenderer.invoke('ontask:call', method, args);
    if (!res || !res.ok) throw new Error((res && res.error) || 'Something went wrong.');
    return res.value;
  };
});
api.copyText = async (text) => {
  const res = await ipcRenderer.invoke('ontask:copyText', String(text == null ? '' : text));
  if (!res || !res.ok) throw new Error((res && res.error) || 'Could not copy the message.');
  return res.value;
};
api.onState = (cb) => {
  const listener = (_event, snapshot) => { try { cb(snapshot); } catch (e) { console.error(e); } };
  ipcRenderer.on('ontask:state', listener);
  return () => ipcRenderer.removeListener('ontask:state', listener);
};
api.onTick = (cb) => {
  const listener = (_event, payload) => { try { cb(payload); } catch (e) { console.error(e); } };
  ipcRenderer.on('ontask:tick', listener);
  return () => ipcRenderer.removeListener('ontask:tick', listener);
};
api.onWhiteboard = (cb) => {
  const listener = (_event, payload) => { try { cb(payload); } catch (e) { console.error(e); } };
  ipcRenderer.on('ontask:whiteboard', listener);
  return () => ipcRenderer.removeListener('ontask:whiteboard', listener);
};
api.onWhiteboardReadProgress = (cb) => {
  const listener = (_event, payload) => { try { cb(payload); } catch (e) { console.error(e); } };
  ipcRenderer.on('ontask:whiteboard-read-progress', listener);
  return () => ipcRenderer.removeListener('ontask:whiteboard-read-progress', listener);
};
api.whiteboardInfo = async () => {
  const res = await ipcRenderer.invoke('ontask:call', 'whiteboardInfo', []);
  if (!res || !res.ok) throw new Error((res && res.error) || 'The whiteboard is not ready.');
  return res.value;
};
api.copyInk = async (payload) => {
  const res = await ipcRenderer.invoke('ontask:call', 'copyInk', [payload || {}]);
  if (!res || !res.ok) throw new Error((res && res.error) || 'Could not copy the ink.');
  return res.value;
};
api.readWhiteboard = async (image, options) => {
  const opts = options && typeof options === 'object' ? options : {};
  const payload = (image && typeof image === 'object') ? image : { image: String(image || ''), strokes: opts.strokes || [], maths: opts.maths !== false };
  const res = await ipcRenderer.invoke('ontask:call', 'readWhiteboard', [payload]);
  if (!res || !res.ok) throw new Error((res && res.error) || 'Could not read the handwriting.');
  return res.value;
};
api.readPaperPage = async (image, options) => {
  const opts = options && typeof options === 'object' ? options : {};
  const payload = {
    image: String(image || ''),
    cacheKey: opts.cacheKey ? String(opts.cacheKey) : '',
    page: Number(opts.page) || 0,
    width: Number(opts.width) || 0,
    height: Number(opts.height) || 0,
    cacheOnly: !!opts.cacheOnly
  };
  const res = await ipcRenderer.invoke('ontask:call', 'readPaperPage', [payload]);
  if (!res || !res.ok) throw new Error((res && res.error) || 'Could not read the page image.');
  return res.value;
};
api.sendInkFreebuff = async (payload) => {
  const res = await ipcRenderer.invoke('ontask:call', 'sendInkFreebuff', [payload || {}]);
  if (!res || !res.ok) throw new Error((res && res.error) || 'Could not save the ink for Freebuff.');
  return res.value;
};

if (process.argv.includes('--ontask-test')) {
  const testMethods = ['advance', 'setFront', 'getFront', 'adapterLog', 'exportPackTo', 'importPackFrom', 'importLessonFrom', 'setTeacherUnlocked', 'getDerived', 'readClipboard'];
  api.test = {};
  testMethods.forEach((method) => {
    api.test[method] = async (...args) => {
      const res = await ipcRenderer.invoke('ontask:test', method, args);
      if (!res || !res.ok) throw new Error((res && res.error) || 'Test call failed.');
      return res.value;
    };
  });
}
contextBridge.exposeInMainWorld('ontask', api);

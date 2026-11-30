const mockSaveEditor = jest.fn();

jest.mock('../src/NativeRNBatchModule', () => ({
  __esModule: true,
  default: { profile_saveEditor: mockSaveEditor },
}));

import { BatchProfileAttributeEditor } from '../src/BatchProfileAttributeEditor';

describe('BatchProfileAttributeEditor', () => {
  beforeEach(() => {
    mockSaveEditor.mockClear();
  });

  it('serializes setEmailOpenTrackingConsent', () => {
    new BatchProfileAttributeEditor().setEmailOpenTrackingConsent('granted').setEmailOpenTrackingConsent('denied').save();

    expect(mockSaveEditor).toHaveBeenCalledWith([
      { type: 'setEmailOpenTrackingConsent', value: 'granted' },
      { type: 'setEmailOpenTrackingConsent', value: 'denied' },
    ]);
  });
});

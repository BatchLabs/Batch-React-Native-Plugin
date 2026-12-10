const mockSaveEditor = jest.fn();

jest.mock('../src/NativeRNBatchModule', () => ({
  __esModule: true,
  default: { profile_saveEditor: mockSaveEditor },
}));

import { BatchEmailOpenTrackingConsent, BatchProfileAttributeEditor } from '../src/BatchProfileAttributeEditor';

describe('BatchProfileAttributeEditor', () => {
  beforeEach(() => {
    mockSaveEditor.mockClear();
  });

  it('serializes setEmailOpenTrackingConsent', () => {
    new BatchProfileAttributeEditor()
      .setEmailOpenTrackingConsent(BatchEmailOpenTrackingConsent.GRANTED)
      .setEmailOpenTrackingConsent(BatchEmailOpenTrackingConsent.DENIED)
      .save();

    expect(mockSaveEditor).toHaveBeenCalledWith([
      { type: 'setEmailOpenTrackingConsent', value: 'GRANTED' },
      { type: 'setEmailOpenTrackingConsent', value: 'DENIED' },
    ]);
  });
});

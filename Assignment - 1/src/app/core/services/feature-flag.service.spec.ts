import { FeatureFlagService } from './feature-flag.service';

describe('FeatureFlagService', () => {

  let service: FeatureFlagService;

  beforeEach(() => {
    service = new FeatureFlagService();
  });

  it('should toggle flag and update enabled state', () => {
    const initialFlags = service.getFlags();
    const flag = initialFlags[0];

    const originalState = flag.enabled;

    service.toggleFlag(flag.id);

    const updatedFlag = service.getFlags()[0];

    expect(updatedFlag.enabled).toBe(!originalState);
  });

  it('should update updatedAt timestamp on toggle', () => {
    const flag = service.getFlags()[0];
    const oldTimestamp = flag.updatedAt;

    service.toggleFlag(flag.id);

    const updatedFlag = service.getFlags()[0];

    expect(updatedFlag.updatedAt).not.toEqual(oldTimestamp);
  });

});
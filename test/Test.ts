import assert from "assert";
import { 
  TestHelpers,
  GovernorRootstockCollective_EIP712DomainChanged
} from "generated";
const { MockDb, GovernorRootstockCollective } = TestHelpers;

describe("GovernorRootstockCollective contract EIP712DomainChanged event tests", () => {
  // Create mock db
  const mockDb = MockDb.createMockDb();

  // Creating mock for GovernorRootstockCollective contract EIP712DomainChanged event
  const event = GovernorRootstockCollective.EIP712DomainChanged.createMockEvent({/* It mocks event fields with default values. You can overwrite them if you need */});

  it("GovernorRootstockCollective_EIP712DomainChanged is created correctly", async () => {
    // Processing the event
    const mockDbUpdated = await GovernorRootstockCollective.EIP712DomainChanged.processEvent({
      event,
      mockDb,
    });

    // Getting the actual entity from the mock database
    let actualGovernorRootstockCollectiveEIP712DomainChanged = mockDbUpdated.entities.GovernorRootstockCollective_EIP712DomainChanged.get(
      `${event.chainId}_${event.block.number}_${event.logIndex}`
    );

    // Creating the expected entity
    const expectedGovernorRootstockCollectiveEIP712DomainChanged: GovernorRootstockCollective_EIP712DomainChanged = {
      id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    };
    // Asserting that the entity in the mock database is the same as the expected entity
    assert.deepEqual(actualGovernorRootstockCollectiveEIP712DomainChanged, expectedGovernorRootstockCollectiveEIP712DomainChanged, "Actual GovernorRootstockCollectiveEIP712DomainChanged should be the same as the expectedGovernorRootstockCollectiveEIP712DomainChanged");
  });
});

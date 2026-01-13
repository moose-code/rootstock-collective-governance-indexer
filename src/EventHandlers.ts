/*
 * Please refer to https://docs.envio.dev for a thorough guide on all Envio indexer features
 */
import {
  GovernorRootstockCollective,
  GovernorRootstockCollective_EIP712DomainChanged,
  GovernorRootstockCollective_Initialized,
  GovernorRootstockCollective_OwnershipTransferred,
  GovernorRootstockCollective_ProposalCanceled,
  GovernorRootstockCollective_ProposalCreated,
  GovernorRootstockCollective_ProposalExecuted,
  GovernorRootstockCollective_ProposalQueued,
  GovernorRootstockCollective_ProposalThresholdSet,
  GovernorRootstockCollective_QuorumNumeratorUpdated,
  GovernorRootstockCollective_TimelockChange,
  GovernorRootstockCollective_Upgraded,
  GovernorRootstockCollective_VoteCast,
  GovernorRootstockCollective_VoteCastWithParams,
  GovernorRootstockCollective_VotingDelaySet,
  GovernorRootstockCollective_VotingPeriodSet,
  StRIFTokenV02,
  StRIFTokenV02_Approval,
  StRIFTokenV02_CollectiveRewardsAddressHasBeenChanged,
  StRIFTokenV02_DelegateChanged,
  StRIFTokenV02_DelegateVotesChanged,
  StRIFTokenV02_EIP712DomainChanged,
  StRIFTokenV02_Initialized,
  StRIFTokenV02_OwnershipTransferred,
  StRIFTokenV02_STRIFCollectiveRewardsErrorSkipChangedTo,
  StRIFTokenV02_Transfer,
  StRIFTokenV02_Upgraded,
  OGContributorsRootstockCollective,
  OGContributorsRootstockCollective_AirDropLocked,
  OGContributorsRootstockCollective_AirdropExecuted,
  OGContributorsRootstockCollective_Approval,
  OGContributorsRootstockCollective_ApprovalForAll,
  OGContributorsRootstockCollective_BatchMetadataUpdate,
  OGContributorsRootstockCollective_Initialized,
  OGContributorsRootstockCollective_MetadataUpdate,
  OGContributorsRootstockCollective_OwnershipTransferred,
  OGContributorsRootstockCollective_Transfer,
  OGContributorsRootstockCollective_Upgraded,
} from "generated";

GovernorRootstockCollective.EIP712DomainChanged.handler(async ({ event, context }) => {
  const entity: GovernorRootstockCollective_EIP712DomainChanged = {
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
  };

  context.GovernorRootstockCollective_EIP712DomainChanged.set(entity);
});

GovernorRootstockCollective.Initialized.handler(async ({ event, context }) => {
  const entity: GovernorRootstockCollective_Initialized = {
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    version: event.params.version,
  };

  context.GovernorRootstockCollective_Initialized.set(entity);
});

GovernorRootstockCollective.OwnershipTransferred.handler(async ({ event, context }) => {
  const entity: GovernorRootstockCollective_OwnershipTransferred = {
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    previousOwner: event.params.previousOwner,
    newOwner: event.params.newOwner,
  };

  context.GovernorRootstockCollective_OwnershipTransferred.set(entity);
});

GovernorRootstockCollective.ProposalCanceled.handler(async ({ event, context }) => {
  const entity: GovernorRootstockCollective_ProposalCanceled = {
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    proposalId: event.params.proposalId,
  };

  context.GovernorRootstockCollective_ProposalCanceled.set(entity);
});

GovernorRootstockCollective.ProposalCreated.handler(async ({ event, context }) => {
  const entity: GovernorRootstockCollective_ProposalCreated = {
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    proposalId: event.params.proposalId,
    proposer: event.params.proposer,
    targets: event.params.targets,
    values: event.params.values,
    signatures: event.params.signatures,
    calldatas: event.params.calldatas,
    voteStart: event.params.voteStart,
    voteEnd: event.params.voteEnd,
    description: event.params.description,
  };

  context.GovernorRootstockCollective_ProposalCreated.set(entity);
});

GovernorRootstockCollective.ProposalExecuted.handler(async ({ event, context }) => {
  const entity: GovernorRootstockCollective_ProposalExecuted = {
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    proposalId: event.params.proposalId,
  };

  context.GovernorRootstockCollective_ProposalExecuted.set(entity);
});

GovernorRootstockCollective.ProposalQueued.handler(async ({ event, context }) => {
  const entity: GovernorRootstockCollective_ProposalQueued = {
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    proposalId: event.params.proposalId,
    etaSeconds: event.params.etaSeconds,
  };

  context.GovernorRootstockCollective_ProposalQueued.set(entity);
});

GovernorRootstockCollective.ProposalThresholdSet.handler(async ({ event, context }) => {
  const entity: GovernorRootstockCollective_ProposalThresholdSet = {
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    oldProposalThreshold: event.params.oldProposalThreshold,
    newProposalThreshold: event.params.newProposalThreshold,
  };

  context.GovernorRootstockCollective_ProposalThresholdSet.set(entity);
});

GovernorRootstockCollective.QuorumNumeratorUpdated.handler(async ({ event, context }) => {
  const entity: GovernorRootstockCollective_QuorumNumeratorUpdated = {
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    oldQuorumNumerator: event.params.oldQuorumNumerator,
    newQuorumNumerator: event.params.newQuorumNumerator,
  };

  context.GovernorRootstockCollective_QuorumNumeratorUpdated.set(entity);
});

GovernorRootstockCollective.TimelockChange.handler(async ({ event, context }) => {
  const entity: GovernorRootstockCollective_TimelockChange = {
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    oldTimelock: event.params.oldTimelock,
    newTimelock: event.params.newTimelock,
  };

  context.GovernorRootstockCollective_TimelockChange.set(entity);
});

GovernorRootstockCollective.Upgraded.handler(async ({ event, context }) => {
  const entity: GovernorRootstockCollective_Upgraded = {
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    implementation: event.params.implementation,
  };

  context.GovernorRootstockCollective_Upgraded.set(entity);
});

GovernorRootstockCollective.VoteCast.handler(async ({ event, context }) => {
  const entity: GovernorRootstockCollective_VoteCast = {
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    voter: event.params.voter,
    proposalId: event.params.proposalId,
    support: event.params.support,
    weight: event.params.weight,
    reason: event.params.reason,
  };

  context.GovernorRootstockCollective_VoteCast.set(entity);
});

GovernorRootstockCollective.VoteCastWithParams.handler(async ({ event, context }) => {
  const entity: GovernorRootstockCollective_VoteCastWithParams = {
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    voter: event.params.voter,
    proposalId: event.params.proposalId,
    support: event.params.support,
    weight: event.params.weight,
    reason: event.params.reason,
    params: event.params.params,
  };

  context.GovernorRootstockCollective_VoteCastWithParams.set(entity);
});

GovernorRootstockCollective.VotingDelaySet.handler(async ({ event, context }) => {
  const entity: GovernorRootstockCollective_VotingDelaySet = {
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    oldVotingDelay: event.params.oldVotingDelay,
    newVotingDelay: event.params.newVotingDelay,
  };

  context.GovernorRootstockCollective_VotingDelaySet.set(entity);
});

GovernorRootstockCollective.VotingPeriodSet.handler(async ({ event, context }) => {
  const entity: GovernorRootstockCollective_VotingPeriodSet = {
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    oldVotingPeriod: event.params.oldVotingPeriod,
    newVotingPeriod: event.params.newVotingPeriod,
  };

  context.GovernorRootstockCollective_VotingPeriodSet.set(entity);
});

StRIFTokenV02.Approval.handler(async ({ event, context }) => {
  const entity: StRIFTokenV02_Approval = {
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    owner: event.params.owner,
    spender: event.params.spender,
    value: event.params.value,
  };

  context.StRIFTokenV02_Approval.set(entity);
});

StRIFTokenV02.CollectiveRewardsAddressHasBeenChanged.handler(async ({ event, context }) => {
  const entity: StRIFTokenV02_CollectiveRewardsAddressHasBeenChanged = {
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    collectiveRewardsAddress: event.params.collectiveRewardsAddress,
  };

  context.StRIFTokenV02_CollectiveRewardsAddressHasBeenChanged.set(entity);
});

StRIFTokenV02.DelegateChanged.handler(async ({ event, context }) => {
  const entity: StRIFTokenV02_DelegateChanged = {
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    delegator: event.params.delegator,
    fromDelegate: event.params.fromDelegate,
    toDelegate: event.params.toDelegate,
  };

  context.StRIFTokenV02_DelegateChanged.set(entity);
});

StRIFTokenV02.DelegateVotesChanged.handler(async ({ event, context }) => {
  const entity: StRIFTokenV02_DelegateVotesChanged = {
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    delegate: event.params.delegate,
    previousVotes: event.params.previousVotes,
    newVotes: event.params.newVotes,
  };

  context.StRIFTokenV02_DelegateVotesChanged.set(entity);
});

StRIFTokenV02.EIP712DomainChanged.handler(async ({ event, context }) => {
  const entity: StRIFTokenV02_EIP712DomainChanged = {
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
  };

  context.StRIFTokenV02_EIP712DomainChanged.set(entity);
});

StRIFTokenV02.Initialized.handler(async ({ event, context }) => {
  const entity: StRIFTokenV02_Initialized = {
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    version: event.params.version,
  };

  context.StRIFTokenV02_Initialized.set(entity);
});

StRIFTokenV02.OwnershipTransferred.handler(async ({ event, context }) => {
  const entity: StRIFTokenV02_OwnershipTransferred = {
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    previousOwner: event.params.previousOwner,
    newOwner: event.params.newOwner,
  };

  context.StRIFTokenV02_OwnershipTransferred.set(entity);
});

StRIFTokenV02.STRIFCollectiveRewardsErrorSkipChangedTo.handler(async ({ event, context }) => {
  const entity: StRIFTokenV02_STRIFCollectiveRewardsErrorSkipChangedTo = {
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    shouldBeSkipped: event.params.shouldBeSkipped,
  };

  context.StRIFTokenV02_STRIFCollectiveRewardsErrorSkipChangedTo.set(entity);
});

StRIFTokenV02.Transfer.handler(async ({ event, context }) => {
  const entity: StRIFTokenV02_Transfer = {
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    from: event.params.from,
    to: event.params.to,
    value: event.params.value,
  };

  context.StRIFTokenV02_Transfer.set(entity);
});

StRIFTokenV02.Upgraded.handler(async ({ event, context }) => {
  const entity: StRIFTokenV02_Upgraded = {
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    implementation: event.params.implementation,
  };

  context.StRIFTokenV02_Upgraded.set(entity);
});

OGContributorsRootstockCollective.AirDropLocked.handler(async ({ event, context }) => {
  const entity: OGContributorsRootstockCollective_AirDropLocked = {
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    numMinted: event.params.numMinted,
  };

  context.OGContributorsRootstockCollective_AirDropLocked.set(entity);
});

OGContributorsRootstockCollective.AirdropExecuted.handler(async ({ event, context }) => {
  const entity: OGContributorsRootstockCollective_AirdropExecuted = {
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    numMinted: event.params.numMinted,
  };

  context.OGContributorsRootstockCollective_AirdropExecuted.set(entity);
});

OGContributorsRootstockCollective.Approval.handler(async ({ event, context }) => {
  const entity: OGContributorsRootstockCollective_Approval = {
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    owner: event.params.owner,
    approved: event.params.approved,
    tokenId: event.params.tokenId,
  };

  context.OGContributorsRootstockCollective_Approval.set(entity);
});

OGContributorsRootstockCollective.ApprovalForAll.handler(async ({ event, context }) => {
  const entity: OGContributorsRootstockCollective_ApprovalForAll = {
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    owner: event.params.owner,
    operator: event.params.operator,
    approved: event.params.approved,
  };

  context.OGContributorsRootstockCollective_ApprovalForAll.set(entity);
});

OGContributorsRootstockCollective.BatchMetadataUpdate.handler(async ({ event, context }) => {
  const entity: OGContributorsRootstockCollective_BatchMetadataUpdate = {
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    fromTokenId: event.params._fromTokenId,
    toTokenId: event.params._toTokenId,
  };

  context.OGContributorsRootstockCollective_BatchMetadataUpdate.set(entity);
});

OGContributorsRootstockCollective.Initialized.handler(async ({ event, context }) => {
  const entity: OGContributorsRootstockCollective_Initialized = {
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    version: event.params.version,
  };

  context.OGContributorsRootstockCollective_Initialized.set(entity);
});

OGContributorsRootstockCollective.MetadataUpdate.handler(async ({ event, context }) => {
  const entity: OGContributorsRootstockCollective_MetadataUpdate = {
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    tokenId: event.params._tokenId,
  };

  context.OGContributorsRootstockCollective_MetadataUpdate.set(entity);
});

OGContributorsRootstockCollective.OwnershipTransferred.handler(async ({ event, context }) => {
  const entity: OGContributorsRootstockCollective_OwnershipTransferred = {
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    previousOwner: event.params.previousOwner,
    newOwner: event.params.newOwner,
  };

  context.OGContributorsRootstockCollective_OwnershipTransferred.set(entity);
});

OGContributorsRootstockCollective.Transfer.handler(async ({ event, context }) => {
  const entity: OGContributorsRootstockCollective_Transfer = {
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    from: event.params.from,
    to: event.params.to,
    tokenId: event.params.tokenId,
  };

  context.OGContributorsRootstockCollective_Transfer.set(entity);
});

OGContributorsRootstockCollective.Upgraded.handler(async ({ event, context }) => {
  const entity: OGContributorsRootstockCollective_Upgraded = {
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    implementation: event.params.implementation,
  };

  context.OGContributorsRootstockCollective_Upgraded.set(entity);
});

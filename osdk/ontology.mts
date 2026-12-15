import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-iso3166-lbn under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objMudakhilEntity = defineObject({
  apiName: "MudakhilEntity",
  displayName: "Market-Entry Entity",
  pluralDisplayName: "Market-Entry Entitys",
  description: "A legal entity registered or seeking registration in Lebanon for public-sector market participation, tracked via the Commercial Registry (Sijil Tijari).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    legalNameArabic: str(),
    legalNameLatin: str(),
    registrationNumber: str(),
    registrationDate: ts(),
    isSme: bool(),
    capitalPaidLbp: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMushtriBeneficiary = defineObject({
  apiName: "MushtriBeneficiary",
  displayName: "Beneficial Owner",
  pluralDisplayName: "Beneficial Owners",
  description: "A natural or legal person with ultimate beneficial ownership or control over a MudakhilEntity, tracked for anti-corruption and beneficial-ownership-disclosure compliance.",
  primaryKeyPropertyApiName: "beneficiaryId",
  titlePropertyApiName: "beneficiaryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    beneficiaryId: str(),
    fullName: str(),
    nationalityCode: str(),
    ownershipPercentage: dbl(),
    isUndisclosed: bool(),
    disclosureDate: ts(),
    entityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMunafaqahProcurement = defineObject({
  apiName: "MunafaqahProcurement",
  displayName: "Procurement Procedure",
  pluralDisplayName: "Procurement Procedures",
  description: "A public procurement process governed by PPA Law No. 244 of 2021 (as amended by Law No. 309 of 2023), tracked through its lifecycle phases.",
  primaryKeyPropertyApiName: "procurementId",
  titlePropertyApiName: "procurementId",
  implementsInterfaces: interfaceMapping,
  properties: {
    procurementId: str(),
    tenderTitleArabic: str(),
    tenderTitleLatin: str(),
    estimatedValueLbp: dbl(),
    publicationDate: ts(),
    currentPhase: str(),
    isPublicProcurement: bool(),
    entityId: str(),
    authorityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objQanunStatute = defineObject({
  apiName: "QanunStatute",
  displayName: "Governing Statute",
  pluralDisplayName: "Governing Statutes",
  description: "A Lebanese law, decree, or regulation that governs market-entry, procurement, or beneficial-ownership obligations, sourced from the statute schema.",
  primaryKeyPropertyApiName: "statuteId",
  titlePropertyApiName: "statuteId",
  implementsInterfaces: interfaceMapping,
  properties: {
    statuteId: str(),
    lawNumber: str(),
    lawTitleArabic: str(),
    lawTitleLatin: str(),
    enactmentDate: ts(),
    issuingAuthority: str(),
    isActive: bool(),
    procurementId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIdaraAuthority = defineObject({
  apiName: "IdaraAuthority",
  displayName: "Regulatory Authority",
  pluralDisplayName: "Regulatory Authoritys",
  description: "A Lebanese government authority responsible for administering market-entry, procurement, or investment regulation (e.g., PPA, Commercial Registry, IDAL).",
  primaryKeyPropertyApiName: "authorityId",
  titlePropertyApiName: "authorityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    authorityId: str(),
    authorityNameArabic: str(),
    authorityNameLatin: str(),
    authorityUrl: str(),
    parentMinistry: str(),
    isOperational: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMarhalahPhase = defineObject({
  apiName: "MarhalahPhase",
  displayName: "Compliance Phase",
  pluralDisplayName: "Compliance Phases",
  description: "A discrete phase in the market-entry or procurement compliance lifecycle, modeled from the phase.cljk module.",
  primaryKeyPropertyApiName: "phaseId",
  titlePropertyApiName: "phaseId",
  implementsInterfaces: interfaceMapping,
  properties: {
    phaseId: str(),
    phaseName: str(),
    phaseOrder: int(),
    isMandatory: bool(),
    estimatedDurationDays: int(),
    lastTransitionDate: ts(),
    entityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkBeneficialOwnerOfEntity = defineLink({
  apiName: "beneficialOwnerOfEntity",
  one: {
    object: objMudakhilEntity,
    metadata: {
      apiName: "beneficiaries",
      displayName: "beneficiaries",
      pluralDisplayName: "beneficiaries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMushtriBeneficiary,
    metadata: {
      apiName: "ownedEntity",
      displayName: "ownedEntity",
      pluralDisplayName: "ownedEntity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkParticipatesInProcurement = defineLink({
  apiName: "participatesInProcurement",
  one: {
    object: objMudakhilEntity,
    metadata: {
      apiName: "procurements",
      displayName: "procurements",
      pluralDisplayName: "procurements",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMunafaqahProcurement,
    metadata: {
      apiName: "participantEntity",
      displayName: "participantEntity",
      pluralDisplayName: "participantEntity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernedByStatute = defineLink({
  apiName: "governedByStatute",
  one: {
    object: objMunafaqahProcurement,
    metadata: {
      apiName: "governingStatutes",
      displayName: "governingStatutes",
      pluralDisplayName: "governingStatutes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objQanunStatute,
    metadata: {
      apiName: "governedProcurement",
      displayName: "governedProcurement",
      pluralDisplayName: "governedProcurement",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "procurementId",
});

export const linkAdministersProcurement = defineLink({
  apiName: "administersProcurement",
  one: {
    object: objIdaraAuthority,
    metadata: {
      apiName: "administeredProcurements",
      displayName: "administeredProcurements",
      pluralDisplayName: "administeredProcurements",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMunafaqahProcurement,
    metadata: {
      apiName: "administeringAuthority",
      displayName: "administeringAuthority",
      pluralDisplayName: "administeringAuthority",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "authorityId",
});

export const linkHasCompliancePhase = defineLink({
  apiName: "hasCompliancePhase",
  one: {
    object: objMudakhilEntity,
    metadata: {
      apiName: "compliancePhases",
      displayName: "compliancePhases",
      pluralDisplayName: "compliancePhases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMarhalahPhase,
    metadata: {
      apiName: "phaseEntity",
      displayName: "phaseEntity",
      pluralDisplayName: "phaseEntity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterMarketEntryEntity = defineCreateObjectAction({
  objectType: objMudakhilEntity,
  apiName: "register-market-entry-entity",
  displayName: "Register Market-Entry Entity",
  description: "Create a new market-entry entity record with Commercial Registry registration details and initial SME classification.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    legalNameArabic: reqStr(),
    legalNameLatin: reqStr(),
    registrationNumber: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDiscloseBeneficialOwner = defineCreateObjectAction({
  objectType: objMushtriBeneficiary,
  apiName: "disclose-beneficial-owner",
  displayName: "Disclose Beneficial Owner",
  description: "Record a formal beneficial-ownership disclosure filing for an undisclosed beneficial owner, updating the disclosure status and date.",
  status: "active",
  parameterConfiguration: {
    beneficiaryId: reqStr(),
    fullName: reqStr(),
    nationalityCode: reqStr(),
    ownershipPercentage: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceProcurementPhase = defineCreateObjectAction({
  objectType: objMunafaqahProcurement,
  apiName: "advance-procurement-phase",
  displayName: "Advance Procurement Phase",
  description: "Transition a procurement procedure to its next lifecycle phase, recording the transition timestamp and updating the current phase.",
  status: "active",
  parameterConfiguration: {
    procurementId: reqStr(),
    tenderTitleArabic: reqStr(),
    tenderTitleLatin: reqStr(),
    estimatedValueLbp: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionValidateStatuteCurrency = defineCreateObjectAction({
  objectType: objQanunStatute,
  apiName: "validate-statute-currency",
  displayName: "Validate Statute Currency",
  description: "Confirm whether a statute is currently in force by checking against the latest amendment records and issuing authority status.",
  status: "active",
  parameterConfiguration: {
    statuteId: reqStr(),
    lawNumber: reqStr(),
    lawTitleArabic: reqStr(),
    lawTitleLatin: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagUndisclosedOwnership = defineCreateObjectAction({
  objectType: objMushtriBeneficiary,
  apiName: "flag-undisclosed-ownership",
  displayName: "Flag Undisclosed Ownership",
  description: "Mark a beneficial owner as requiring enhanced scrutiny due to non-disclosure of ownership in public filings.",
  status: "active",
  parameterConfiguration: {
    beneficiaryId: reqStr(),
    fullName: reqStr(),
    nationalityCode: reqStr(),
    ownershipPercentage: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

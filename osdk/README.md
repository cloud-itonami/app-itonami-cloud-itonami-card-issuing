<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-cloud-itonami-card-issuing — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-card-iss-v1`
- **Display Name**: CARD-ISSUING Canonical Taxonomy
- **Verification State**: `confirmed`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.BunruiTaikeiScheme`
- **Cross-Ontology Links (2)**: `cardIssuingToRepositoryAnchor` -> `gov.RepositoryAnchor`, `cardIssuingToCanonicalParent` -> `oac.BunruiTaikeiScheme`
- **Indexed Markdown Artifacts**: 9 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (4)
- `CardIssuingSchemeEntry` (PK: `schemeEntryId`) — Confirmed canonical scheme entry aligned to oac.BunruiTaikeiScheme (CARD-ISSUING).
- `CardIssuingConceptNode` (PK: `conceptNodeId`) — Deterministic classification node implementing oac.ContentAddressedArtifact.
- `CardIssuingCrosswalkEdge` (PK: `crosswalkEdgeId`) — Deterministic typed crosswalk link connecting CARD-ISSUING concepts to external registries.
- `CardIssuingReceipt` (PK: `receiptId`) — Content-addressed CARv2 / B2 persistence receipt for CARD-ISSUING.

<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-cloud-itonami-souji — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-souji-v1`
- **Display Name**: SOUJI Canonical Taxonomy
- **Verification State**: `confirmed`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.BunruiTaikeiScheme`
- **Cross-Ontology Links (2)**: `soujiToRepositoryAnchor` -> `gov.RepositoryAnchor`, `soujiToCanonicalParent` -> `oac.BunruiTaikeiScheme`
- **Indexed Markdown Artifacts**: 6 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (4)
- `SoujiSchemeEntry` (PK: `schemeEntryId`) — Confirmed canonical scheme entry aligned to oac.BunruiTaikeiScheme (SOUJI).
- `SoujiConceptNode` (PK: `conceptNodeId`) — Deterministic classification node implementing oac.ContentAddressedArtifact.
- `SoujiCrosswalkEdge` (PK: `crosswalkEdgeId`) — Deterministic typed crosswalk link connecting SOUJI concepts to external registries.
- `SoujiReceipt` (PK: `receiptId`) — Content-addressed CARv2 / B2 persistence receipt for SOUJI.

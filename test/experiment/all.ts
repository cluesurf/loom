// The barrel. Imports every experiment file for its registration side effect,
// so the runner sees the whole registry. An experiment never imports another
// experiment, only code/.

import '@/test/experiment/compression/surrogate-commuting-square'
import '@/test/experiment/design/a-rule-change-moves-the-outcome'
import '@/test/experiment/foundations/aggregation-recomputes'
import '@/test/experiment/foundations/determinism'
import '@/test/experiment/hierarchy/levels-block-but-cannot-compel'
import '@/test/experiment/institution/goal-displacement'

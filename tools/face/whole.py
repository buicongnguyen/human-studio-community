# Human Studio Community - (c) 2026 Bui Cong Nguyen - SolluxLabs.com
# SPDX-License-Identifier: MPL-2.0
"""Step 2 of the natural face, see carry.py. The 20 whole expressions of GNM (happy, surprise, disgust, a wink ...).

    python tools/face/whole.py <work folder>          needs the package gnm of Google and tensorflow

Google's sampler makes many faces for one feeling. Without a random part it gives the middle one of all of them.
"""
import sys
from pathlib import Path

import numpy as np
from gnm.shape import semantic_sampler

sampler, out = semantic_sampler.ExpressionSampler(), {}
for expression in semantic_sampler.Expression:
    which = np.zeros((1, sampler._num_classes), 'float32')
    which[0, int(expression)] = 1
    none = np.zeros((1, sampler._latent_dim), 'float32')
    out[expression.name.lower()] = np.asarray(sampler._decoder.predict([none, which], verbose=0)[0])
np.savez(Path(sys.argv[1]) / 'whole.npz', **out)
print(len(out), 'expressions')

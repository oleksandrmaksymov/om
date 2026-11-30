/* ———— SplitText Masked Text Reveal (osmo documented approach) ———— */

const splitConfig = {
  lines: { duration: 0.8, stagger: 0.08 },
  words: { duration: 0.6, stagger: 0.015, max: 0.8 },   // per word; max: the whole text's stagger never takes longer
                                                        // (texts up to ~53 words, all headings, keep 0.015 per word)
  chars: { duration: 0.4, stagger: 0.01 }
};

export function initMaskTextScrollReveal(scope) {
  var splits = [];
  scope.querySelectorAll('[data-split]').forEach(function(heading) {
    var type = heading.dataset.splitReveal || 'lines';
    /* words (TEST, data-split-reveal="words"): split into words only, each in its own mask (SplitText
       type 'words' + mask 'words', GSAP docs) — no line wrappers, so the browser re-wraps the words itself
       when the width changes (no wait for a re-split), like creativewebmanual.com */
    var typesToSplit =
      type === 'lines' ? 'lines' :
      type === 'words' ? 'words' :
      'lines, words, chars';

    splits.push(SplitText.create(heading, {
      type: typesToSplit,
      mask: type === 'words' ? 'words' : 'lines',
      autoSplit: true,
      /* SplitText option (GSAP docs): keep the white space as written. With the default (true) SplitText
         collapses every white space — the non-breaking space (Option+Space) included — into a normal space,
         so names like "Axion Studio" could break across lines. Checked: no [data-split] text on the site
         has double spaces or line breaks that this would show. */
      reduceWhiteSpace: false,
      onSplit: function(instance) {
        gsap.set(heading, { autoAlpha: 1 });
        var config = splitConfig[type];
        var targets = instance[type];
        /* a long text (words) shares at most config.max seconds between its words, so a 150-word paragraph
           comes in as fast as a heading; shorter texts keep their per-word stagger unchanged */
        var stagger = config.max ? Math.min(config.stagger, config.max / targets.length) : config.stagger;
        var animVars = {
          yPercent: 110,
          duration: config.duration,
          stagger: stagger,
          ease: 'expo.out',
        };

        if (heading._splitInVP === undefined) {
          heading._splitInVP = ScrollTrigger.isInViewport(heading);
        }

        if (heading._splitInVP) {
          animVars.delay = 0.5;
        } else {
          animVars.scrollTrigger = {
            trigger: heading,
            start: 'clamp(top 75%)',
            once: true,
          };
        }

        return gsap.from(targets, animVars);
      }
    }));
  });

  /* Page cleanup (Barba leave): GSAP docs — revert() restores the text, stops autoSplit
     and kills the animation returned by onSplit (with its ScrollTrigger) */
  return function() {
    splits.forEach(function(split) { split.revert(); });
  };
}

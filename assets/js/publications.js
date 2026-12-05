/*
 * ============================================================
 *  PUBLICATION LIST  —  edit this file to add new papers.
 * ============================================================
 *
 *  Every page that lists papers (Publications and Research)
 *  reads from this one list, so a new paper only has to be
 *  added here.
 *
 *  To add a paper, copy one entry and change the fields:
 *
 *  {
 *    title:    "Paper title",             // HTML allowed (e.g. <i>z</i>, H&beta;)
 *    authors:  "Jeon, J., et al.",        // "Jeon, J." / "Jeon" is bolded automatically
 *    year:     2027,
 *    venue:    "The Astrophysical Journal, 1010, 42",   // or "Submitted to ApJ"
 *    doi:      "10.3847/1538-4357/xxxxxx", // optional; the title links here
 *    arxiv:    "2701.01234",              // optional; adds an "arXiv" button
 *                                         //   (title links here if no doi)
 *    type:    "first",                   // "first" | "coauthor" | "whitepaper"
 *    topics:   ["simulations"]            // which Research sections list it:
 *                                         //   "simulations", "semianalytic",
 *                                         //   "analytic", "firststars"
 *  },
 *
 *  Order does not matter: pages sort by year (newest first).
 *  Within a year, entries keep the order they have here.
 */

const PUBLICATIONS = [

  /* ---------------- First-author ---------------- */
  {
    title: "Heavy Seeds and the Multi-scale Fueling of Early Supermassive Black Holes and Little Red Dots",
    authors: "Jeon, J., et al.",
    year: 2026,
    venue: "Submitted to The Astrophysical Journal",
    arxiv: "2610.36089",
    type: "first",
    topics: ["simulations"]
  },
  {
    title: "Early Supermassive Black Holes and Little Red Dots Require Free-Fall Growth",
    authors: "Jeon, J., et al.",
    year: 2026,
    venue: "The Open Journal of Astrophysics, 9",
    doi: "10.33232/001c.175636",
    type: "first",
    topics: ["analytic"]
  },
  {
    title: "What is Powering the Enigmatic He&nbsp;II Emitter Hebe: The First Stars or Black Holes?",
    authors: "Jeon, J., et al.",
    year: 2026,
    venue: "The Astrophysical Journal, 1006, 27",
    doi: "10.3847/1538-4357/ae7bea",
    type: "first",
    topics: ["firststars"]
  },
  {
    title: "Hunting for the First Explosions at the High-Redshift Frontier",
    authors: "Jeon, J., et al.",
    year: 2026,
    venue: "The Astrophysical Journal, 1001, 3",
    doi: "10.3847/1538-4357/ae517d",
    type: "first",
    topics: ["firststars"]
  },
  {
    title: "Little Red Dots and their Progenitors from Direct Collapse Black Holes",
    authors: "Jeon, J., et al.",
    year: 2026,
    venue: "The Astrophysical Journal, 998, 148",
    doi: "10.3847/1538-4357/ae3725",
    type: "first",
    topics: ["semianalytic"]
  },
  {
    title: "The Emerging Black Hole Mass Function in the High-Redshift Universe",
    authors: "Jeon, J., et al.",
    year: 2025,
    venue: "The Astrophysical Journal, 988, 110",
    doi: "10.3847/1538-4357/ade2e1",
    type: "first",
    topics: ["semianalytic"]
  },
  {
    title: "Physical Pathways for JWST-Observed Supermassive Black Holes in the Early Universe",
    authors: "Jeon, J., et al.",
    year: 2025,
    venue: "The Astrophysical Journal, 979, 127",
    doi: "10.3847/1538-4357/ad9f3a",
    type: "first",
    topics: ["simulations"]
  },
  {
    title: "Observability of Low-Luminosity AGN in the Early Universe with JWST",
    authors: "Jeon, J., et al.",
    year: 2023,
    venue: "Monthly Notices of the Royal Astronomical Society, 524, 176&ndash;187",
    doi: "10.1093/mnras/stad1877",
    type: "first",
    topics: ["simulations"]
  },
  {
    title: "Maximal X-ray Feedback in the Pre-reionization Universe",
    authors: "Jeon, J., et al.",
    year: 2022,
    venue: "Monthly Notices of the Royal Astronomical Society, 515, 5568&ndash;5575",
    doi: "10.1093/mnras/stac2182",
    type: "first",
    topics: ["analytic"]
  },

  /* ---------------- Co-author ---------------- */
  {
    title: "Observing the First Supermassive Black Holes with JWST",
    authors: "Song, H., Jeon, J., et al.",
    year: 2026,
    venue: "Submitted to The Astrophysical Journal",
    arxiv: "2611.39430",
    type: "coauthor",
    topics: []
  },
  {
    title: "Little Red Dots with Broad H&beta; Lines Reveal the Black Hole Mass Function at 7 &lt; <i>z</i> &lt; 9.5",
    authors: "Taylor, A., et al. (incl. Jeon)",
    year: 2026,
    venue: "Submitted to The Astrophysical Journal",
    arxiv: "2610.37564",
    type: "coauthor",
    topics: []
  },
  {
    title: "The Road to Normalcy: Environment-Driven Evolutionary Pathways for Primordial Black Holes",
    authors: "Zhang, S., Jeon, J., et al.",
    year: 2026,
    venue: "Submitted to The Astrophysical Journal",
    arxiv: "2608.23498",
    type: "coauthor",
    topics: []
  },
  {
    title: "A Rapid Evolution in the Observed <i>M</i><sub>BH</sub>/<i>M</i><sub>&lowast;</sub> Relation at <i>z</i> &gt; 3 Revealed via Spectro-photometric SED-Modeling",
    authors: "Gupta, A., et al. (incl. Jeon)",
    year: 2026,
    venue: "Submitted to The Astrophysical Journal",
    arxiv: "2605.30414",
    type: "coauthor",
    topics: []
  },
  {
    title: "A GLIMPSE of Intermediate Mass Black Holes in the Epoch of Reionization: Witnessing the Descendants of Direct Collapse?",
    authors: "Fei, Q., et al. (incl. Jeon)",
    year: 2026,
    venue: "The Astrophysical Journal, 1003, 244",
    doi: "10.3847/1538-4357/ae6248",
    type: "coauthor",
    topics: []
  },
  {
    title: "How do Massive Primordial Black Holes Impact the Formation of the First Stars and Galaxies?",
    authors: "Zhang, S., Liu, B., Bromm, V., Jeon, J., et al.",
    year: 2025,
    venue: "The Astrophysical Journal, 987, 185",
    doi: "10.3847/1538-4357/adddb4",
    type: "coauthor",
    topics: []
  },
  {
    title: "Broad-Line AGN at 3.5 &lt; <i>z</i> &lt; 6: The Black Hole Mass Function and a Connection with Little Red Dots",
    authors: "Taylor, A., Finkelstein, S., Kocevski, D., Jeon, J., et al.",
    year: 2025,
    venue: "The Astrophysical Journal, 986, 165",
    doi: "10.3847/1538-4357/add15b",
    type: "coauthor",
    topics: []
  },

  /* ---------------- White papers ---------------- */
  {
    title: "Why a Multi-Cycle Treasury Program is Essential to Maximize JWST&rsquo;s Scientific Contributions to Galaxy Formation",
    authors: "Genesis Community, et al. (incl. Jeon)",
    year: 2026,
    venue: "JWST Multi-Cycle Treasury concept call, STScI",
    arxiv: "2611.07027",
    type: "whitepaper",
    topics: []
  },
  {
    title: "Black Hole Seeds and Little Red Dots: Connecting Formation and Growth with a JWST Multi-Cycle Treasury Program",
    authors: "Pacucci, F., et al. (incl. Jeon)",
    year: 2026,
    venue: "JWST Multi-Cycle Treasury concept call, STScI",
    arxiv: "2611.07006",
    type: "whitepaper",
    topics: []
  },
  {
    title: "What Observations are Needed to Advance our Theoretical Understanding of Galaxy Formation at High Redshift?",
    authors: "Katz, H., et al. (incl. Jeon)",
    year: 2026,
    venue: "JWST Multi-Cycle Treasury concept call, STScI",
    arxiv: "2611.10102",
    type: "whitepaper",
    topics: []
  }
];

/*
 * Renders the publication lists from assets/js/publications.js.
 * You should not need to edit this file to add papers.
 *
 * Any element with a data-pubs attribute is filled with papers:
 *   <ol data-pubs="first"></ol>            first-author papers
 *   <ol data-pubs="coauthor"></ol>         co-author papers
 *   <ol data-pubs="whitepaper"></ol>       white papers
 *   <ol data-pubs="topic:simulations"></ol> papers tagged with a research topic
 *   <ol data-pubs="recent" data-limit="5"></ol> newest papers of any kind
 */
(function () {
  function sortNewest(list) {
    // Stable sort: newest year first, original order kept within a year.
    return list
      .map(function (p, i) { return { p: p, i: i }; })
      .sort(function (a, b) { return (b.p.year - a.p.year) || (a.i - b.i); })
      .map(function (x) { return x.p; });
  }

  function boldMe(authors) {
    return authors
      .replace(/Jeon, J\./g, "<strong>Jeon, J.</strong>")
      .replace(/incl\. Jeon\)/g, "incl. <strong>Jeon</strong>)");
  }

  function link(href, label) {
    return '<a class="pub-link" href="' + href + '" target="_blank" rel="noopener">' + label + "</a>";
  }

  function entry(p) {
    var links = [];

    var titleUrl = p.doi ? "https://doi.org/" + p.doi : (p.arxiv ? "https://arxiv.org/abs/" + p.arxiv : null);
    var title = titleUrl
      ? '<a href="' + titleUrl + '" target="_blank" rel="noopener">' + p.title + "</a>"
      : p.title;

    return (
      '<li class="pub">' +
        '<div class="pub-title">' + title + "</div>" +
        '<div class="pub-authors">' + boldMe(p.authors) + " (" + p.year + ")</div>" +
        '<div class="pub-venue">' + p.venue + (p.arxiv && !p.doi ? ", arXiv:" + p.arxiv : "") + "</div>" +
        (links.length ? '<div class="pub-links">' + links.join("") + "</div>" : "") +
      "</li>"
    );
  }

  function select(key) {
    if (key === "recent" || key === "all") return PUBLICATIONS.slice();
    if (key.indexOf("topic:") === 0) {
      var t = key.slice(6);
      return PUBLICATIONS.filter(function (p) { return (p.topics || []).indexOf(t) !== -1; });
    }
    return PUBLICATIONS.filter(function (p) { return p.type === key; });
  }

  document.addEventListener("DOMContentLoaded", function () {
    if (typeof PUBLICATIONS === "undefined") return;

    document.querySelectorAll("[data-pubs]").forEach(function (el) {
      var list = sortNewest(select(el.getAttribute("data-pubs")));
      var limit = parseInt(el.getAttribute("data-limit"), 10);
      if (limit) list = list.slice(0, limit);
      el.innerHTML = list.length
        ? list.map(entry).join("")
        : '<li class="pub-empty">Papers coming soon.</li>';
    });

    document.querySelectorAll("[data-pub-count]").forEach(function (el) {
      el.textContent = select(el.getAttribute("data-pub-count")).length;
    });
  });
})();

(function () {
  if (void 0 === window.tiSnippet || !1 === window.tiSnippet) {
    window.tiSnippet = !0;
    var c = document.currentScript,
      a = c.getAttribute("src");
    if (-1 == a.indexOf(".trustindex.") || -1 == a.indexOf("richsnippet.js"))
      window.tiSnippet = !1;
    else {
      var b = a.split("?");
      if (2 > b.length) window.tiSnippet = !1;
      else {
        b = b[b.length - 1];
        b = b.split("&")[0];
        a = new URL(a).origin;
        -1 === a.indexOf("cdn.trustindex.io") && (a += "/cdn");
        var d = new XMLHttpRequest();
        d.open(
          "GET",
          a + "/companies/" + b.substring(0, 2) + "/" + b + "/richsnippet.json"
        );
        d.send();
        d.onload = function () {
          4 == d.readyState &&
            200 == d.status &&
            -1 ==
              d.responseText.indexOf(
                "The page is not found or this feature is not accessible because you do not have paid package."
              ) &&
            (c.removeAttribute("src"),
            c.removeAttribute("defer"),
            c.removeAttribute("async"),
            c.setAttribute("type", "application/ld+json"),
            c.setAttribute("data-trustindex", "1"),
            (c.innerHTML = d.responseText));
        };
      }
    }
  }
})();

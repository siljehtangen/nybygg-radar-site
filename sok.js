(function(){var q=document.getElementById('q');if(!q)return;q.addEventListener('input',function(){var t=q.value.toLowerCase().trim();
document.querySelectorAll('tr[data-search]').forEach(function(r){r.hidden=t&&r.getAttribute('data-search').indexOf(t)<0;});
document.querySelectorAll('section').forEach(function(s){s.hidden=!s.querySelector('tr[data-search]:not([hidden])');});});})();

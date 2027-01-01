const puzzle = {
  title: 'Beat The Dragon Twin',
};

const heading = document.getElementById('puzzle-title');
document.title = heading ? puzzle.title : document.querySelector('h1').textContent + ' | ' + puzzle.title;
if (heading) heading.textContent = puzzle.title;

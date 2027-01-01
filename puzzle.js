// Set the title once for all pages. Leave portrait empty for a blank frame.
const puzzle = {
  title: 'Beat The Spirit Dragon',
  portrait: './Ugin_Profile.png',
};

const heading = document.getElementById('puzzle-title');
document.title = heading ? puzzle.title : document.querySelector('h1').textContent + ' | ' + puzzle.title;
if (heading) heading.textContent = puzzle.title;

const portrait = document.querySelector('.portrait');
if (portrait && puzzle.portrait) {
  const image = new Image();
  image.alt = '';
  image.src = puzzle.portrait;
  portrait.append(image);
}

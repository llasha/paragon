const fs = require('fs');

// Helper to convert snake_case or kebab-case to PascalCase
const toPascalCase = (str) => str
  .split(/[-_]/)
  .map(word => word.charAt(0).toUpperCase() + word.slice(1))
  .join('');

const CONFLICTING_ICONS = ['badge', 'check_box', 'image', 'input', 'menu', 'spinner', 'tab'];

// USE "../" because this script runs from the icons/ folder
const muiIcons = fs.readdirSync('../node_modules/@material-icons/svg/svg/');

muiIcons.forEach((iconName) => {
  const possibleSources = [
    `../node_modules/@material-icons/svg/svg/${iconName}/${iconName}.svg`,
    `../node_modules/@material-icons/svg/svg/${iconName}/sharp.svg`,
    `../node_modules/@material-icons/svg/svg/${iconName}/24px.svg`
  ];

  const pascalName = toPascalCase(iconName);
  const resolvedName = CONFLICTING_ICONS.includes(iconName) ? `${pascalName}Icon` : pascalName;
  const destFile = `./svg/${resolvedName}.svg`;

  const sourceFile = possibleSources.find(src => fs.existsSync(src));

  if (sourceFile && !fs.existsSync(destFile)) {
    fs.copyFileSync(sourceFile, destFile);
  }
});



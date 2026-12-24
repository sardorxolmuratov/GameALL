const colors = {
  pixel:  { body: '#ffcb46', keys: '#10121a', button: '#ba4714', sparkle: '#fff0ad' },
  cinema: { body: '#cefb45', keys: '#0b0d0e', button: '#4b7510', sparkle: '#fafaf8' },
  press:  { body: '#db3610', keys: '#fffaf2', button: '#ffcf53', sparkle: '#181815' },
  cloud:  { body: '#8155ed', keys: '#ffffff', button: '#ffca58', sparkle: '#ffb530' },
};

export function gamepad(theme) {
  const { body, keys, button, sparkle } = colors[theme];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 45"><rect x="2" y="1" width="44" height="43" rx="12" fill="${body}"/><path fill="${keys}" d="M18 9v22l18-11zM10 34h28v3H10z"/></svg>`;
}

export function showToast(message){window.dispatchEvent(new CustomEvent('daybloom:toast',{detail:message}));}

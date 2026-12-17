const gmailRegex = /^[a-zA-Z0-9._%+-]+@gmail\.com$/i;

export function isValidGmail(email: string): boolean {
  return gmailRegex.test(email.trim());
}

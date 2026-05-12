import crypto from 'crypto';

export const generateSlug = (length = 8) => {
  return crypto.randomBytes(length).toString('hex').substring(0, length);
};

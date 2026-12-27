import { execFileSync } from 'node:child_process';

// Read-only audit. Match literal contact values, not the word "email" in a
// job description. Report counts and ref names, never the addresses themselves.
const email = '[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\\.[A-Za-z]{2,}';
const contact = `mailto:${email}|email[[:space:]]*:[[:space:]]*["']${email}|tel:\\+?[0-9][0-9(). -]{6,}[0-9]|\\+385[0-9 ().-]{7,}`;
const contentPaths = ['src', 'public', 'content', 'README.md'];

function git(args, noMatchesAllowed = false) {
  try {
    return execFileSync('git', args, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], maxBuffer: 8 * 1024 * 1024 }).trim();
  } catch (error) {
    if (noMatchesAllowed && error.status === 1) return '';
    throw new Error(`Git history audit failed (${args[0]}); no contact values were logged.`);
  }
}
const lines = value => value.split(/\r?\n/).filter(Boolean);

try {
  const refs = lines(git(['for-each-ref', '--format=%(refname)', 'refs/heads', 'refs/remotes', 'refs/tags']))
    .filter(ref => !ref.endsWith('/HEAD'));
  const affectedRefs = refs.filter(ref => git(['grep', '-I', '-l', '-E', '-e', contact, ref, '--', ...contentPaths], true));
  const matchingCommits = new Set(lines(git(['log', '--all', '--format=%H', '-G', contact, '--', ...contentPaths])));
  const documents = new Set(lines(git(['log', '--all', '--format=', '--name-only', '--', '*.pdf', '*.doc', '*.docx', '*.odt', '*.rtf', '*.vcf'])));
  const authorEmails = new Set(lines(git(['log', '--all', '--format=%ae'])));
  const nonNoreplyAuthors = [...authorEmails].filter(address => !address.toLowerCase().endsWith('@users.noreply.github.com'));
  console.log(JSON.stringify({
    scope: 'Locally reachable Git refs only; remote state is not refreshed.',
    scannedRefs: refs.length,
    commitsChangingLiteralContact: matchingCommits.size,
    affectedRefTips: affectedRefs,
    distinctHistoricalDocumentPaths: documents.size,
    distinctAuthorEmails: authorEmails.size,
    distinctNonNoreplyAuthorEmails: nonNoreplyAuthors.length,
    note: 'Review matches privately; a non-noreply author address is not necessarily personal. Nothing is rewritten or pushed.',
  }, null, 2));
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}

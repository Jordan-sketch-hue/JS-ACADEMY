// app/page.tsx exists alongside app/(site)/page.tsx — Next resolves (site)/page.tsx
// as the root route. This file must NOT exist or will conflict.
// Delete this file: app/(site)/page.tsx is the actual homepage.
export { default } from './(site)/page'

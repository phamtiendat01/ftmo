import { Helmet } from 'react-helmet-async';

export default function TestHelmet() {
  return (
    <>
      <Helmet>
        <title>Helmet Test</title>
        <meta name="description"  content="Test description from Helmet" />
      </Helmet>
      <h1>Helmet đang hoạt động</h1>
    </>
  );
}


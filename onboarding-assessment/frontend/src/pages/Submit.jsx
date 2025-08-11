import Form from '../components/Form.jsx';

export default function Submit() {
  return (
    <section className="container py-16 md:py-24">
      <div className="max-w-xl">
        <h1 className="text-2xl md:text-3xl font-bold text-secondary">Submit your details</h1>
        <p className="mt-2 text-muted">We will get back to you shortly.</p>
        <div className="mt-8 bg-white border border-border rounded-lg shadow-card p-6">
          <Form />
        </div>
      </div>
    </section>
  );
}
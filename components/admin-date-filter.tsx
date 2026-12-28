'use client';

export default function AdminDateFilter({ date }: { date: string }) {
  return (
    <form className="date-filter" action="/admin/sivakan" method="get">
      <label htmlFor="date">தேதி</label>
      <input
        id="date"
        type="date"
        name="date"
        defaultValue={date}
        required
        onChange={(event) => {
          if (event.currentTarget.value && event.currentTarget.validity.valid) {
            event.currentTarget.form?.requestSubmit();
          }
        }}
      />
      <button type="submit">காட்டு →</button>
      <a className="today-link" href="/admin/sivakan">இன்று</a>
    </form>
  );
}

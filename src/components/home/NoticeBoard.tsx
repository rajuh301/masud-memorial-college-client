const notices = [
  "Semester Exam starts from 10th June",
  "Admission Open for 2026",
  "College will remain closed on Friday",
];

export default function NoticeBoard() {
  return (
    <section className="py-20">
      <div className="max-w-4xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-6">Notice Board</h2>

        <ul className="space-y-4">
          {notices.map((notice, i) => (
            <li
              key={i}
              className="bg-white p-4 rounded-lg shadow border-l-4 border-blue-600"
            >
              {notice}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

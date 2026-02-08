/*
function DiaryView({ diaryText, setDiaryText }) {
return (
<textarea
placeholder="Write about your day..."
value={diaryText}
onChange={(e) => setDiaryText(e.target.value)}
style={{ width: "100%", height: "300px" }}
/>
);
}

export default DiaryView;

*/
//figma design
function DiaryView({ diaryText, setDiaryText }) {
  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">My Diary</h1>

      <textarea
        value={diaryText}
        onChange={(e) => setDiaryText(e.target.value)}
        className="w-full h-96 bg-card p-4 rounded-xl outline-none resize-none"
        placeholder="Write about your day..."
      />
    </div>
  );
}

export default DiaryView;

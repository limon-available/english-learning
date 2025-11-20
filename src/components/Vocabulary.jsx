 import { useEffect, useState } from "react";
import { FaBook } from "react-icons/fa";
import { HiSpeakerWave, HiInformationCircle } from "react-icons/hi2";

export default function Vocabulary() {
  const [lessons, setLessons] = useState([]);
  const [activeLesson, setActiveLesson] = useState(null);
  const [words, setWords] = useState([]);
  const [details, setDetails] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [loading, setLoading] = useState(false)

  // ---------------------- Load Lessons (API-01) -----------------------
  useEffect(() => {
    fetch("https://openapi.programming-hero.com/api/levels/all")
      .then((res) => res.json())
      .then((data) => {
        setLessons(data.data);
        setActiveLesson(data.data[0]?.level_no);
      });
  }, []);

  
  // ---------------------- Load Words (API-02) -----------------------
  const handleLessonClick = async (lessonNo) => {
    setActiveLesson(lessonNo);
    setLoading(true); // show spinner

    const response = await fetch(
      `https://openapi.programming-hero.com/api/level/${lessonNo}`
    );
    const data = await response.json();

    setWords(data?.data || []); // avoid undefined
    setLoading(false); // hide spinner
  };

 useEffect(() => {
  if (activeLesson !== null) {
    handleLessonClick(activeLesson);
  }
}, [activeLesson]);


  // --------------------- Text-To-Speech ---------------------------
  const speakWord = (text) => {
    const speech = new SpeechSynthesisUtterance(text);
    speech.lang = "en-US";
    speech.rate = 0.9;
    speech.pitch = 1;
    window.speechSynthesis.speak(speech);
  };

  // ---------------------- Word Details (API-03) --------------------
  const handleDetails = async (id) => {
    const response = await fetch(
      `https://openapi.programming-hero.com/api/word/${id}`
    );
    const data = await response.json();

    setDetails(data?.data || null);
    setModalOpen(true);
  };

  return (
    <div
      id="learn"
      className="w-full flex flex-col justify-center items-center mt-6 scroll-mt-24"
    >
   <h2 className="relative z-20 text-2xl font-bold mb-4">
  <span className="text-blue-400">Let's </span>Learn Vocabulary
</h2>


      <div className="flex gap-2 flex-wrap">
        {lessons.map((lesson) => (
          <button
            key={lesson.id}
            onClick={() => handleLessonClick(lesson.level_no)}
            className={`flex items-center gap-1 px-4 py-2 rounded-lg border transition-all duration-200 ${
              activeLesson === lesson.level_no
                ? "bg-[#422AD5] text-white border-[#422AD5]"
                : "bg-white text-[#422AD5] border-[#422AD5] hover:bg-[#f0f0ff]"
            }`}
          >
            <FaBook className="text-sm" />
            Lesson-{lesson.level_no}
          </button>
        ))}
      </div>

      {/* ---------------------- Loading Spinner ---------------------- */}
      {loading && (
        <div className="mt-10 flex justify-center">
          <div className="w-10 h-10 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
        </div>
      )}

      {/* ---------------------- Words Section ------------------------ */}
      <div className="w-full mt-6">
        {!loading && words.length === 0 && (
          <div className="col-span-full text-center py-10 bg-white border rounded-xl shadow">
            <p className="text-gray-500 text-lg">No Word Found for this lesson</p>
          </div>
        )}

        {!loading && words.length > 0 && (
          <div className="bg-gray-100 border-2 border-gray-100 grid grid-cols-1 md:grid-cols-4 gap-4">
            {words.map((item) => (
              <div key={item.id} className="p-4 border rounded-xl shadow-sm">
                <div>
                  <h2 className="text-xl font-bold text-[#422AD5]">
                    {item.word}
                  </h2>
                  <p className="mt-1">
                    Meaning: {item.meaning ?? "N/A"}
                  </p>
                  <p className="text-gray-600">
                    Pronunciation: {item.pronunciation ?? "N/A"}
                  </p>
                </div>

                {/* Icons */}
                <div className="flex justify-between items-center mb-2 mt-3">
                  <button onClick={() => handleDetails(item.id)}>
                    <HiInformationCircle className="text-2xl text-[#422AD5]" />
                  </button>

                  <button
                    className="text-[#422AD5] hover:text-[#2e1aa3]"
                    onClick={() => speakWord(item.word)}
                  >
                    <HiSpeakerWave className="text-2xl" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* ---------------------- Modal UI ---------------------------- */}
      {modalOpen && details && (
        <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">
          <div className="bg-white w-11/12 md:w-1/3 p-6 rounded-xl shadow-xl">
            <h2 className="text-2xl font-bold text-[#422AD5]">{details.word}</h2>

            <p className="text-gray-700 text-lg mt-1">
              Pronunciation:
              <span className="font-medium"> {details.pronunciation}</span>
            </p>

            <p className="mt-3 text-gray-700">
              <span className="font-semibold">Meaning:</span> {details.meaning}
            </p>

            <p className="mt-3 text-gray-700">
              <span className="font-semibold">Example:</span> {details.sentence}
            </p>

            <p className="mt-3 text-gray-700">
              <span className="font-semibold">Synonyms:</span>{" "}
              {details.synonyms?.join(", ") || "No synonyms"}
            </p>

            <button
              className="mt-5 w-full bg-[#422AD5] text-white py-2 rounded-lg hover:bg-[#341fb1]"
              onClick={() => setModalOpen(false)}
            >
              Complete Learning
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

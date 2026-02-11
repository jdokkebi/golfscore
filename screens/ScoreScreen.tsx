
import React, { useState, useMemo } from 'react';

// 구글 앱스 스크립트 웹 앱 URL (사용자가 직접 설정해야 함)
const APPS_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbyES-aVRUFgHvyVfu7u7fTmt7Zf-952Y0pf60uZrsbPvUm85u-wdyjORegfrh8AWLI/exec';

interface Partner {
  name: string;
  score: number;
  isWinner?: boolean;
}

interface RoundRecord {
  id: string;
  course: string;
  frontCourseName: string;
  backCourseName: string;
  date: string;
  time: string;
  location: string;
  totalScore: number;
  frontScore: number;
  backScore: number;
  partners: Partner[];
}

const ScoreScreen: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [isAdding, setIsAdding] = useState(false);

  // 라운드 기록 상태 (초기 샘플 데이터 포함)
  const [records, setRecords] = useState<RoundRecord[]>([
    {
      id: '1',
      course: '스카이72 오션코스',
      frontCourseName: '전반',
      backCourseName: '후반',
      date: '2025-02-05',
      time: '07:30',
      location: '인천',
      totalScore: 88,
      frontScore: 45,
      backScore: 43,
      partners: [{ name: '김철수', score: 92 }, { name: '이영희', score: 85, isWinner: true }]
    },
    {
      id: '2',
      course: '남서울CC',
      frontCourseName: '인코스',
      backCourseName: '아웃코스',
      date: '2025-01-28',
      time: '08:00',
      location: '서울',
      totalScore: 93,
      frontScore: 47,
      backScore: 46,
      partners: [{ name: '박지민', score: 88, isWinner: true }, { name: '최동욱', score: 95 }]
    },
    {
      id: '3',
      course: '레이크사이드CC',
      frontCourseName: '남코스',
      backCourseName: '서코스',
      date: '2025-01-20',
      time: '09:00',
      location: '경기 용인',
      totalScore: 86,
      frontScore: 44,
      backScore: 42,
      partners: [{ name: '정해인', score: 82, isWinner: true }]
    },
    {
      id: '4',
      course: '가평베네스트 GC',
      frontCourseName: '메이플',
      backCourseName: '파인',
      date: '2025-01-10',
      time: '07:00',
      location: '경기 가평',
      totalScore: 82,
      frontScore: 40,
      backScore: 42,
      partners: [{ name: '강석호', score: 85 }]
    }
  ]);

  // 입력 폼 데이터 상태
  const [formData, setFormData] = useState({
    course: '',
    frontCourseName: '전반',
    backCourseName: '후반',
    date: new Date().toISOString().split('T')[0],
    time: '08:00',
    location: '',
    frontScore: 45,
    backScore: 45,
    partners: [{ name: '', score: 90 }] as Partner[]
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handlePartnerChange = (index: number, field: keyof Partner, value: string | number) => {
    const newPartners = [...formData.partners];
    newPartners[index] = { ...newPartners[index], [field]: value };
    setFormData(prev => ({ ...prev, partners: newPartners }));
  };

  const addPartnerField = () => {
    setFormData(prev => ({ ...prev, partners: [...prev.partners, { name: '', score: 90 }] }));
  };

  const removePartnerField = (index: number) => {
    setFormData(prev => ({ ...prev, partners: prev.partners.filter((_, i) => i !== index) }));
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const totalScore = Number(formData.frontScore) + Number(formData.backScore);
    const newRecord: RoundRecord = {
      id: Date.now().toString(),
      course: formData.course,
      frontCourseName: formData.frontCourseName,
      backCourseName: formData.backCourseName,
      date: formData.date,
      time: formData.time,
      location: formData.location,
      totalScore,
      frontScore: Number(formData.frontScore),
      backScore: Number(formData.backScore),
      partners: formData.partners.map(p => ({
        ...p,
        score: Number(p.score),
        isWinner: Number(p.score) > totalScore
      }))
    };

    // 로컬 목록에 추가
    setRecords(prev => [newRecord, ...prev]);

    // 구글 앱스 스크립트로 데이터 전송
    try {
      await fetch(APPS_SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newRecord)
      });
      console.log('Record synced with Google Sheets');
    } catch (err) {
      console.error('Sync failed:', err);
    }

    // 폼 초기화 및 닫기
    setIsAdding(false);
    setFormData({
      course: '',
      frontCourseName: '전반',
      backCourseName: '후반',
      date: new Date().toISOString().split('T')[0],
      time: '08:00',
      location: '',
      frontScore: 45,
      backScore: 45,
      partners: [{ name: '', score: 90 }]
    });
  };

  // 검색 필터링 로직
  const filteredRecords = useMemo(() => {
    const query = searchQuery.toLowerCase().trim();
    if (!query) return records;

    return records.filter(record => {
      const inCourse = record.course.toLowerCase().includes(query);
      const inDate = record.date.toLowerCase().includes(query);
      const inLocation = record.location.toLowerCase().includes(query);
      const inPartners = record.partners.some(p => p.name.toLowerCase().includes(query));
      const inFrontCourse = record.frontCourseName.toLowerCase().includes(query);
      const inBackCourse = record.backCourseName.toLowerCase().includes(query);
      
      return inCourse || inDate || inLocation || inPartners || inFrontCourse || inBackCourse;
    });
  }, [records, searchQuery]);

  const selectedRecord = records.find(r => r.id === selectedId);

  // 신규 추가 폼 렌더링
  if (isAdding) {
    return (
      <div className="min-h-full bg-[#0f172a] p-4 pb-24 animate-in slide-in-from-bottom duration-300 overflow-y-auto">
        <header className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-white">라운드 정보 입력</h2>
          <button onClick={() => setIsAdding(false)} className="text-gray-400 hover:text-white p-2">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </header>

        <form onSubmit={handleSave} className="space-y-6">
          {/* 기본 정보 섹션 */}
          <section className="bg-[#1e293b] p-5 rounded-3xl border border-gray-800 space-y-4 shadow-xl">
            <div>
              <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1.5 ml-1 tracking-widest">골프장 명</label>
              <input required name="course" value={formData.course} onChange={handleInputChange} className="w-full bg-[#0f172a] border border-gray-700 rounded-2xl px-4 py-3 text-white focus:ring-2 focus:ring-green-500 outline-none transition-all" placeholder="골프장 이름을 입력하세요" />
            </div>
            <div>
              <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1.5 ml-1 tracking-widest">지역</label>
              <input name="location" value={formData.location} onChange={handleInputChange} className="w-full bg-[#0f172a] border border-gray-700 rounded-2xl px-4 py-3 text-white focus:ring-2 focus:ring-green-500 outline-none transition-all" placeholder="예: 경기 용인, 인천 송도" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1.5 ml-1 tracking-widest">날짜</label>
                <input required type="date" name="date" value={formData.date} onChange={handleInputChange} className="w-full bg-[#0f172a] border border-gray-700 rounded-2xl px-4 py-3 text-white focus:ring-2 focus:ring-green-500 outline-none text-sm" />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1.5 ml-1 tracking-widest">시간</label>
                <input type="time" name="time" value={formData.time} onChange={handleInputChange} className="w-full bg-[#0f172a] border border-gray-700 rounded-2xl px-4 py-3 text-white focus:ring-2 focus:ring-green-500 outline-none text-sm" />
              </div>
            </div>
          </section>

          {/* 스코어 정보 섹션 */}
          <section className="bg-[#1e293b] p-5 rounded-3xl border border-gray-800 space-y-4 shadow-xl">
            <h4 className="text-[#4ade80] text-xs font-bold uppercase tracking-widest border-b border-gray-700 pb-3 mb-2">코스 및 스코어</h4>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-3">
                <input name="frontCourseName" value={formData.frontCourseName} onChange={handleInputChange} className="w-full bg-[#0f172a] border border-gray-700 rounded-xl px-4 py-2 text-white text-xs focus:ring-1 focus:ring-green-500 outline-none" placeholder="전반 코스명" />
                <input type="number" name="frontScore" value={formData.frontScore} onChange={handleInputChange} className="w-full bg-[#0f172a] border border-gray-700 rounded-2xl py-4 text-white text-center text-2xl font-black italic focus:ring-2 focus:ring-green-500 outline-none" />
                <p className="text-center text-[10px] text-gray-500 font-bold uppercase">전반 스코어</p>
              </div>
              <div className="space-y-3">
                <input name="backCourseName" value={formData.backCourseName} onChange={handleInputChange} className="w-full bg-[#0f172a] border border-gray-700 rounded-xl px-4 py-2 text-white text-xs focus:ring-1 focus:ring-green-500 outline-none" placeholder="후반 코스명" />
                <input type="number" name="backScore" value={formData.backScore} onChange={handleInputChange} className="w-full bg-[#0f172a] border border-gray-700 rounded-2xl py-4 text-white text-center text-2xl font-black italic focus:ring-2 focus:ring-green-500 outline-none" />
                <p className="text-center text-[10px] text-gray-500 font-bold uppercase">후반 스코어</p>
              </div>
            </div>
            <div className="pt-4 text-center">
              <p className="text-gray-500 text-[10px] font-bold uppercase tracking-widest">총 라운드 합계</p>
              <p className="text-5xl font-black text-[#22d3ee] italic tracking-tighter">
                {Number(formData.frontScore) + Number(formData.backScore)}
              </p>
            </div>
          </section>

          {/* 동반자 섹션 */}
          <section className="bg-[#1e293b] p-5 rounded-3xl border border-gray-800 space-y-4 shadow-xl">
            <div className="flex justify-between items-center border-b border-gray-700 pb-3 mb-2">
              <h4 className="text-white text-xs font-bold uppercase tracking-widest">동반자 정보</h4>
              <button type="button" onClick={addPartnerField} className="bg-green-600/20 text-green-400 text-[10px] font-bold px-3 py-1.5 rounded-full hover:bg-green-600/30 transition-colors uppercase">
                + 동반자 추가
              </button>
            </div>
            {formData.partners.map((partner, idx) => (
              <div key={idx} className="flex items-center space-x-2 animate-in fade-in slide-in-from-right-2 duration-300">
                <input required placeholder="동반자 이름" value={partner.name} onChange={(e) => handlePartnerChange(idx, 'name', e.target.value)} className="flex-1 bg-[#0f172a] border border-gray-700 rounded-2xl px-4 py-3 text-white text-sm focus:ring-2 focus:ring-green-500 outline-none" />
                <input type="number" placeholder="타수" value={partner.score} onChange={(e) => handlePartnerChange(idx, 'score', e.target.value)} className="w-20 bg-[#0f172a] border border-gray-700 rounded-2xl px-2 py-3 text-white text-center font-bold focus:ring-2 focus:ring-green-500 outline-none" />
                {formData.partners.length > 1 && (
                  <button type="button" onClick={() => removePartnerField(idx)} className="text-red-500 p-2 hover:bg-red-500/10 rounded-full transition-colors">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7" />
                    </svg>
                  </button>
                )}
              </div>
            ))}
          </section>

          <div className="flex space-x-4 pt-2">
            <button type="submit" className="flex-1 bg-[#4ade80] text-[#0f172a] font-black py-4 rounded-3xl uppercase tracking-widest shadow-lg shadow-green-500/20 active:scale-95 transition-all">
              라운드 기록 저장
            </button>
          </div>
        </form>
      </div>
    );
  }

  // 상세 화면 렌더링
  if (selectedRecord) {
    return (
      <div className="min-h-full bg-[#0f172a] p-4 pb-24 animate-in fade-in duration-300">
        <button 
          onClick={() => setSelectedId(null)}
          className="flex items-center text-gray-400 mb-6 hover:text-white transition-colors"
        >
          <svg className="w-6 h-6 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          <span className="font-medium">목록으로</span>
        </button>

        <div className="bg-[#1e293b] border border-gray-700 rounded-2xl overflow-hidden shadow-2xl">
          <div className="p-5 border-b border-gray-700/50">
            <div className="flex justify-between items-start mb-4">
              <h3 className="text-[#4ade80] text-xl font-extrabold tracking-tight">
                {selectedRecord.course}
              </h3>
              <div className="flex items-center space-x-2">
                <span className="text-[#22d3ee] text-4xl font-black italic tracking-tighter leading-none">
                  {selectedRecord.totalScore}
                </span>
                <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
                </svg>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-gray-300 text-xs mb-4 opacity-90">
              <div className="flex items-center space-x-1.5">
                <svg className="w-3.5 h-3.5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <span>{selectedRecord.date}</span>
              </div>
              <div className="flex items-center space-x-1.5">
                <svg className="w-3.5 h-3.5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span>{selectedRecord.time}</span>
              </div>
              <div className="flex items-center space-x-1.5">
                <svg className="w-3.5 h-3.5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                </svg>
                <span>{selectedRecord.location}</span>
              </div>
            </div>
            <div className="text-right">
              <p className="text-gray-400 text-xs font-medium">
                {selectedRecord.frontCourseName} {selectedRecord.frontScore} / {selectedRecord.backCourseName} {selectedRecord.backScore}
              </p>
            </div>
          </div>

          <div className="p-6 space-y-8 bg-[#1e293b]/50">
            <div className="grid grid-cols-2 gap-8">
              <div>
                <p className="text-gray-400 text-xs font-bold mb-2 uppercase tracking-wide">전반 코스</p>
                <p className="text-[#4ade80] font-black italic tracking-tighter text-lg">{selectedRecord.frontCourseName}</p>
              </div>
              <div>
                <p className="text-gray-400 text-xs font-bold mb-2 uppercase tracking-wide">후반 코스</p>
                <p className="text-[#22d3ee] font-black italic tracking-tighter text-lg">{selectedRecord.backCourseName}</p>
              </div>
            </div>

            <div>
              <div className="flex items-center mb-4">
                <svg className="w-4 h-4 text-gray-400 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
                <h4 className="text-white font-bold text-base">동반자</h4>
              </div>
              
              <div className="grid grid-cols-2 gap-3">
                {selectedRecord.partners.map((partner, idx) => (
                  <div key={idx} className="bg-[#0f172a]/50 border border-gray-700/50 rounded-xl p-4 flex flex-col justify-between min-h-[100px] relative">
                    <p className="text-white font-bold text-sm mb-2">{partner.name}</p>
                    <div className="flex items-center justify-between">
                      <span className={`text-2xl font-black italic tracking-tighter ${partner.isWinner ? 'text-yellow-400' : 'text-red-400'}`}>
                        {partner.score}
                      </span>
                      {partner.isWinner && (
                        <div className="text-yellow-400">
                          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M19 5h-2V3H7v2H5c-1.1 0-2 .9-2 2v1c0 2.55 1.92 4.63 4.39 4.94A5.01 5.01 0 0011 15.9V19H7v2h10v-2h-4v-3.1a5.01 5.01 0 004.61-4.96C20.08 10.63 22 8.55 22 6V5c0-1.1-.9-2-2-2zM5 7h2v3c-1.1 0-2-.9-2-2V7zm14 2c0 1.1-.9 2-2 2V7h2v2z"/>
                          </svg>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 목록 화면 렌더링
  return (
    <div className="min-h-full bg-[#0f172a] p-4 pb-24">
      {/* 상단 타이틀 및 추가 버튼 */}
      <div className="flex justify-between items-center mb-4 px-2">
        <h2 className="text-xl font-bold text-white">라운드 기록</h2>
        <button onClick={() => setIsAdding(true)} className="bg-green-600 text-white p-2 rounded-xl shadow-lg active:scale-95 transition-transform hover:bg-green-500">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
        </button>
      </div>

      {/* 검색 바 */}
      <div className="relative mb-5 px-1">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
          <svg className="h-4 w-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
        <input
          type="text"
          placeholder="골프장, 날짜, 동반자 이름 검색..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="block w-full pl-11 pr-4 py-3 bg-[#1e293b] border border-gray-700 rounded-2xl text-white text-sm focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all placeholder-gray-500 shadow-inner"
        />
      </div>

      {/* 리스트 영역 (컴팩트하게 조정) */}
      <div className="space-y-3">
        {filteredRecords.length > 0 ? (
          filteredRecords.map((record) => (
            <div 
              key={record.id} 
              onClick={() => setSelectedId(record.id)}
              className="bg-[#1e293b] border border-gray-700/60 rounded-xl p-3.5 shadow-lg relative overflow-hidden active:scale-[0.98] transition-all cursor-pointer hover:bg-[#243147]"
            >
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-[#4ade80] text-base font-extrabold tracking-tight truncate max-w-[70%]">
                  {record.course}
                </h3>
                <div className="flex items-center space-x-2">
                  <span className="text-[#22d3ee] text-2xl font-black italic tracking-tighter leading-none">
                    {record.totalScore}
                  </span>
                  <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>

              <div className="flex items-center gap-x-3 text-gray-400 text-[11px] mb-3 opacity-80">
                <span className="flex items-center">
                  <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  {record.date}
                </span>
                <span className="flex items-center">
                  <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  </svg>
                  {record.location}
                </span>
              </div>

              {/* 하단에 동반자 일부 노출 (검색 시각화 도움) */}
              <div className="flex justify-between items-center border-t border-gray-700/30 pt-2">
                <div className="flex -space-x-1 overflow-hidden">
                  {record.partners.map((p, i) => (
                    <div key={i} className="text-[9px] text-gray-500 bg-gray-800 px-1.5 py-0.5 rounded-full border border-gray-700">
                      {p.name}
                    </div>
                  ))}
                </div>
                <p className="text-gray-500 text-[10px] font-medium">
                  {record.frontScore} / {record.backScore}
                </p>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-20 text-gray-500 text-sm">
            검색 결과가 없습니다.
          </div>
        )}
      </div>
    </div>
  );
};

export default ScoreScreen;

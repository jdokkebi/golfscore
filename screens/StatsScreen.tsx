
import React from 'react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';

const StatsScreen: React.FC = () => {
  // 스코어 데이터 (최근 순서대로)
  const recentScores = [
    { id: 1, date: '02/05', score: 88, course: '스카이72' },
    { id: 2, date: '01/28', score: 93, course: '남서울CC' },
    { id: 3, date: '01/20', score: 86, course: '레이크사이드CC' },
    { id: 4, date: '01/10', score: 82, course: '가평베네스트' },
    { id: 5, date: '12/28', score: 85, course: '잭니클라우스' },
    { id: 6, date: '12/15', score: 89, course: '남서울CC' },
    { id: 7, date: '12/01', score: 91, course: '스카이72' },
    { id: 8, date: '11/20', score: 84, course: '해비치' },
    { id: 9, date: '11/10', score: 87, course: '레이크사이드CC' },
    { id: 10, date: '10/30', score: 80, course: '블루헤런' },
  ];

  // 그래프용 (최근 5경기, 시간순 정렬)
  const chartData = [...recentScores.slice(0, 5)].reverse();
  
  // 평균 스코어 계산 (최근 5경기)
  const avgScore5 = (chartData.reduce((acc, curr) => acc + curr.score, 0) / 5).toFixed(1);

  // 핸디캡 (가상의 계산 로직 결과)
  const handicapAll = 12.4;
  const handicapRecent10 = 11.8;

  // 방문 횟수 상위 골프장 데이터
  const topCourses = [
    { name: '스카이72 오션코스', count: 12 },
    { name: '남서울CC', count: 9 },
    { name: '레이크사이드CC', count: 7 },
    { name: '가평베네스트', count: 5 },
    { name: '잭니클라우스 GC', count: 4 },
    { name: '해비치 CC', count: 4 },
    { name: '블루헤런 CC', count: 3 },
    { name: '라비에벨 CC', count: 2 },
    { name: '웰링턴 CC', count: 2 },
    { name: '핀크스 GC', count: 1 },
  ];

  return (
    <div className="min-h-full bg-[#0f172a] p-6 pb-24 text-white">
      <header className="mb-8">
        <h2 className="text-2xl font-bold tracking-tight">Game Analytics 📊</h2>
        <p className="text-gray-400 text-sm">나의 골프 성적 분석</p>
      </header>

      {/* 스코어 변화 그래프 섹션 */}
      <section className="mb-10">
        <div className="bg-[#1e293b] rounded-3xl p-6 border border-gray-800 shadow-2xl">
          <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-6">최근 5경기 스코어 변화</h3>
          <div className="h-48 w-full mb-4">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="scoreGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4ade80" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#4ade80" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#334155" opacity={0.3} />
                <XAxis 
                  dataKey="date" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{fontSize: 12, fill: '#64748b'}}
                  dy={10}
                />
                <YAxis hide domain={['dataMin - 5', 'dataMax + 5']} />
                <Tooltip 
                  contentStyle={{backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '12px'}}
                  labelStyle={{color: '#94a3b8'}}
                />
                <Area 
                  type="monotone" 
                  dataKey="score" 
                  stroke="#4ade80" 
                  strokeWidth={3} 
                  fill="url(#scoreGradient)" 
                  animationDuration={1500}
                  dot={{ r: 4, fill: '#4ade80', strokeWidth: 2, stroke: '#1e293b' }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <div className="flex justify-between items-center pt-4 border-t border-gray-700/50">
            <span className="text-gray-400 text-sm font-medium">최근 5경기 평균</span>
            <span className="text-2xl font-black text-[#4ade80]">{avgScore5} <span className="text-xs font-normal text-gray-500">타</span></span>
          </div>
        </div>
      </section>

      {/* 핸디캡 섹션 */}
      <section className="mb-10">
        <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-4 px-1">My Handicap</h3>
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-[#1e293b] p-5 rounded-3xl border border-gray-800 shadow-lg text-center">
            <p className="text-gray-500 text-[10px] font-bold uppercase tracking-tighter mb-1">전체 라운드</p>
            <p className="text-3xl font-black text-white">{handicapAll}</p>
          </div>
          <div className="bg-[#1e293b] p-5 rounded-3xl border border-gray-800 shadow-lg text-center">
            <p className="text-gray-500 text-[10px] font-bold uppercase tracking-tighter mb-1">최근 10개 라운드</p>
            <p className="text-3xl font-black text-[#22d3ee]">{handicapRecent10}</p>
          </div>
        </div>
      </section>

      {/* 골프장 방문 순위 섹션 */}
      <section>
        <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-4 px-1">Top 10 Courses</h3>
        <div className="bg-[#1e293b] rounded-3xl overflow-hidden border border-gray-800 shadow-xl">
          <ul className="divide-y divide-gray-800">
            {topCourses.map((course, idx) => (
              <li key={idx} className="flex justify-between items-center p-4 px-6 hover:bg-gray-800/50 transition-colors">
                <div className="flex items-center space-x-4">
                  <span className={`text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full ${idx < 3 ? 'bg-green-600/20 text-green-400' : 'text-gray-600'}`}>
                    {idx + 1}
                  </span>
                  <span className="text-sm font-semibold text-gray-200">{course.name}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <span className="text-sm font-bold text-white">{course.count}</span>
                  <span className="text-[10px] text-gray-500 font-medium">회</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
};

export default StatsScreen;

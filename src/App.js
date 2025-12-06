// src/App.js
import React, { useState, useEffect, useRef } from "react";
import {
  Home,
  Search,
  Filter,
  Maximize,
  MessageCircle,
  Ruler,
  FileText,
  Box,
  Armchair,
  Upload,
  X,
  ChevronLeft,
  Send,
  Save,
  Grid,
  User,
  LogIn,
  LogOut,
  MapPin,
  List,
  MessageSquare
} from "lucide-react";

// ---------------- 0. 색상 및 데이터 상수 ----------------
const TYPE_COLORS = {
  "원룸": "#2563eb",    // 파랑
  "투룸": "#16a34a",    // 초록
  "오피스텔": "#9333ea", // 보라
  "아파트": "#ea580c"   // 주황
};

const initialProperties = [
  {
    id: 1, type: "원룸", dealType: "월세", price: "1000/60",
    address: "동대문구 휘경동 293-94", lat: 37.586422, lng: 127.059887,
    floor: 3, area: "25m²", desc: "서울시립대 정문 3분 거리, 풀옵션 신축 원룸",
    lumaUrl: "https://lumalabs.ai/embed/c8a7dd2d-3573-424a-9a48-feec67416c26?mode=sparkles&background=%23ffffff&color=%23000000&showTitle=true&loadBg=true&logoPosition=bottom-left&infoPosition=bottom-right&cinematicVideo=undefined&showMenu=false",
  },
  {
    id: 2, type: "오피스텔", dealType: "전세", price: "1억 5000",
    address: "동대문구 전농동 123-45", lat: 37.5854, lng: 127.0458,
    floor: 8, area: "35m²", desc: "청량리역 역세권, 보안 철저한 하이엔드 오피스텔",
    lumaUrl: "https://my.matterport.com/show/?m=RsKKA9cRJnj&play=1&ts=0",
  },
  {
    id: 3, type: "투룸", dealType: "월세", price: "3000/80",
    address: "동대문구 휘경동 11-22", lat: 37.5880, lng: 127.0610,
    floor: 2, area: "45m²", desc: "친구와 살기 좋은 넓은 투룸, 베란다 있음",
    lumaUrl: "https://my.matterport.com/show/?m=XgoN2VoBwzZ",
  },
  {
    id: 4, type: "아파트", dealType: "매매", price: "8억 5000",
    address: "동대문구 전농동 래미안 크레시티", lat: 37.5810, lng: 127.0520,
    floor: 15, area: "84m²", desc: "남향, 로얄동 로얄층, 탁 트인 시티뷰",
    lumaUrl: "https://my.matterport.com/show?play=1&lang=ko&m=RjvoH5w4P6t",
  },
  {
    id: 5, type: "원룸", dealType: "전세", price: "8000",
    address: "동대문구 답십리동 44", lat: 37.5750, lng: 127.0550,
    floor: 1, area: "20m²", desc: "가성비 좋은 분리형 원룸, 중기청 대출 가능",
    lumaUrl: "https://my.matterport.com/show/?m=vv6PJb47v6n",
  },
];

// ---------------- 2. 메인 컴포넌트 ----------------
function UOSRoomFinder() {
  const [currentPage, setCurrentPage] = useState("map");
  const [selectedProperty, setSelectedProperty] = useState(null);
  const [isFullScreen, setIsFullScreen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false); 
  
  const [filters, setFilters] = useState({
    oneroom: true, tworoom: true, officetel: true, apartment: true
  });
  const [searchQuery, setSearchQuery] = useState("");

  const mapRef = useRef(null);
  const mapInstance = useRef(null);
  const markersRef = useRef([]); 

  // 1. 지도 초기화
  useEffect(() => {
    if (currentPage !== "map") return;
    if (!window.kakao || !window.kakao.maps) return;
    if (mapInstance.current) return; 

    const container = mapRef.current;
    const options = { center: new window.kakao.maps.LatLng(37.5838, 127.0594), level: 5 };
    const map = new window.kakao.maps.Map(container, options);
    mapInstance.current = map;
  }, [currentPage]);

  // 2. 마커 업데이트
  useEffect(() => {
    if (!mapInstance.current) return;

    markersRef.current.forEach(overlay => overlay.setMap(null));
    markersRef.current = [];

    initialProperties.forEach((p) => {
      let isVisible = false;
      if (p.type === "원룸" && filters.oneroom) isVisible = true;
      if (p.type === "투룸" && filters.tworoom) isVisible = true;
      if (p.type === "오피스텔" && filters.officetel) isVisible = true;
      if (p.type === "아파트" && filters.apartment) isVisible = true;

      if (isVisible) {
        const pos = new window.kakao.maps.LatLng(p.lat, p.lng);
        const color = TYPE_COLORS[p.type] || "#374151";

        const content = document.createElement("div");
        content.style.cssText = `
          background: white; border: 2px solid ${color}; border-radius: 20px;
          padding: 6px 12px; font-weight: bold; font-size: 13px; color: ${color};
          box-shadow: 0 4px 6px rgba(0,0,0,0.15); cursor: pointer; display: flex; align-items: center; gap: 4px;
          transition: transform 0.1s;
        `;
        content.innerHTML = `<span>${p.dealType}</span> <span>${p.price}</span>`;
        
        content.onclick = () => {
          setSelectedProperty(p);
          setIsFullScreen(false);
          mapInstance.current.panTo(pos);
        };

        const overlay = new window.kakao.maps.CustomOverlay({
          position: pos, content: content, yAnchor: 1.5, map: mapInstance.current
        });
        
        markersRef.current.push(overlay);
      }
    });
  }, [filters, currentPage]); 

  // 주소 검색 핸들러
  const handleSearch = (e) => {
    e.preventDefault();
    alert(`'${searchQuery}' 주소로 이동합니다. (데모)`);
  };

  return (
    <div style={{ height: "100vh", display: "flex", flexDirection: "column", fontFamily: "sans-serif" }}>
      
      {/* 헤더 */}
      <header style={{ padding: "12px 20px", borderBottom: "1px solid #e5e7eb", display: "flex", alignItems: "center", justifyContent: "space-between", background: "white", zIndex: 50 }}>
        <div style={{ display: "flex", alignItems: "center", gap: "8px", cursor: "pointer" }} onClick={() => setCurrentPage("map")}>
          <Home size={24} color="#2563eb" />
          <span style={{ fontSize: "18px", fontWeight: "800", color: "#1f2937" }}>UOS 3D Realty</span>
        </div>

        <form onSubmit={handleSearch} style={{ flex: 1, maxWidth: "400px", margin: "0 20px", position: "relative" }}>
          <Search size={18} style={{ position: "absolute", left: "12px", top: "50%", transform: "translateY(-50%)", color: "#9ca3af" }} />
          <input 
            type="text" 
            placeholder="주소, 지역 또는 단지명 검색" 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{ width: "100%", padding: "10px 10px 10px 40px", borderRadius: "8px", border: "1px solid #e5e7eb", background: "#f9fafb", outline: "none", boxSizing: "border-box" }} 
          />
        </form>

        <div style={{ display: "flex", gap: "10px" }}>
          <button onClick={() => setCurrentPage("add")} style={btnStyle("outline")}>매물 등록</button>
          <button onClick={() => setCurrentPage("interior")} style={btnStyle("primary")}>3D 인테리어</button>
          {isLoggedIn ? (
            <button onClick={() => setCurrentPage("mypage")} style={btnStyle("outline")}><User size={18}/> My</button>
          ) : (
            <button onClick={() => setCurrentPage("login")} style={btnStyle("outline")}><LogIn size={18}/> 로그인</button>
          )}
        </div>
      </header>

      {/* 메인 컨텐츠 */}
      <div style={{ flex: 1, position: "relative", overflow: "hidden" }}>
        
        {/* 1. 지도 뷰 */}
        <div style={{ width: "100%", height: "100%", display: currentPage === "map" ? "block" : "none" }}>
            <div ref={mapRef} style={{ width: "100%", height: "100%" }} />
            
            {/* 필터 */}
            <div style={{ position: "absolute", top: 20, right: 20, background: "white", padding: "16px", borderRadius: "12px", boxShadow: "0 4px 12px rgba(0,0,0,0.15)", zIndex: 10 }}>
              <div style={{ fontSize: "14px", fontWeight: "700", marginBottom: "12px", display: "flex", alignItems: "center", gap: "6px" }}>
                <Filter size={16} /> 매물 종류
              </div>
              <FilterCheckbox label="원룸" color={TYPE_COLORS["원룸"]} checked={filters.oneroom} onChange={() => setFilters(p => ({...p, oneroom: !p.oneroom}))} />
              <FilterCheckbox label="투룸" color={TYPE_COLORS["투룸"]} checked={filters.tworoom} onChange={() => setFilters(p => ({...p, tworoom: !p.tworoom}))} />
              <FilterCheckbox label="오피스텔" color={TYPE_COLORS["오피스텔"]} checked={filters.officetel} onChange={() => setFilters(p => ({...p, officetel: !p.officetel}))} />
              <FilterCheckbox label="아파트" color={TYPE_COLORS["아파트"]} checked={filters.apartment} onChange={() => setFilters(p => ({...p, apartment: !p.apartment}))} />
            </div>

            {/* 하단 미리보기 카드 */}
            {selectedProperty && !isFullScreen && (
              <div style={{ position: "absolute", bottom: 30, left: "50%", transform: "translateX(-50%)", width: "90%", maxWidth: "800px", background: "white", borderRadius: "20px", padding: "0", boxShadow: "0 25px 50px rgba(0,0,0,0.25)", zIndex: 20, display: "flex", overflow: "hidden", height: "240px" }}>
                <button onClick={() => setSelectedProperty(null)} style={{ position: "absolute", top: 15, right: 15, border: "none", background: "white", borderRadius: "50%", padding: "6px", cursor: "pointer", boxShadow: "0 2px 5px rgba(0,0,0,0.1)", zIndex: 5 }}><X size={20} /></button>
                
                <div style={{ width: "45%", height: "100%", background: "#f3f4f6", position: "relative" }}>
                   <iframe src={selectedProperty.lumaUrl} style={{ width: "100%", height: "100%", border: "none" }} title="preview" />
                   <div style={{ position: "absolute", bottom: 10, left: 10, background: "rgba(0,0,0,0.6)", color: "white", padding: "4px 8px", borderRadius: "4px", fontSize: "11px" }}>3D Preview</div>
                </div>
                
                <div style={{ flex: 1, padding: "24px", display: "flex", flexDirection: "column", justifyContent: "center" }}>
                  <div style={{ fontSize: "14px", color: TYPE_COLORS[selectedProperty.type], fontWeight: "700", marginBottom: "6px" }}>
                    {selectedProperty.type} · {selectedProperty.dealType}
                  </div>
                  <div style={{ fontSize: "24px", fontWeight: "800", marginBottom: "6px" }}>{selectedProperty.price}</div>
                  <div style={{ fontSize: "16px", color: "#4b5563", marginBottom: "auto" }}>{selectedProperty.address}</div>
                  <div style={{ fontSize: "14px", color: "#6b7280", marginBottom: "16px" }}>{selectedProperty.desc}</div>
                  
                  <button onClick={() => setIsFullScreen(true)} style={{ ...btnStyle("primary"), width: "100%", justifyContent: "center", padding: "12px" }}>
                    <Maximize size={18} /> 3D 크게 보기 & 상세 정보
                  </button>
                </div>
              </div>
            )}
        </div>

        {/* 2. 로그인 페이지 */}
        {currentPage === "login" && (
            <LoginPage onLogin={() => { setIsLoggedIn(true); setCurrentPage("map"); }} />
        )}

        {/* 3. 마이 페이지 */}
        {currentPage === "mypage" && (
            <MyPage onLogout={() => { setIsLoggedIn(false); setCurrentPage("map"); }} />
        )}

        {/* 4. 기타 페이지 */}
        {currentPage === "add" && <AddPropertyPage />}
        {currentPage === "interior" && <InteriorPage />}

        {/* 5. 전체화면 3D 뷰어 (몰입 모드) */}
        {isFullScreen && selectedProperty && (
          <FullScreen3DViewer 
            property={selectedProperty} 
            onClose={() => setIsFullScreen(false)} 
            onInterior={() => {
                setIsFullScreen(false); // 전체화면 닫기
                setCurrentPage("interior"); // 인테리어 페이지로 이동
            }}
          />
        )}

      </div>
    </div>
  );
}

// ---------------- 3. 서브 컴포넌트들 ----------------

const FilterCheckbox = ({ label, color, checked, onChange }) => (
  <div onClick={onChange} style={{ display: "flex", alignItems: "center", padding: "6px 0", cursor: "pointer" }}>
    <div style={{ width: "18px", height: "18px", borderRadius: "4px", border: `2px solid ${checked ? color : "#d1d5db"}`, background: checked ? color : "white", marginRight: "10px", display: "flex", alignItems: "center", justifyContent: "center" }}>
      {checked && <div style={{ width: "8px", height: "8px", borderRadius: "2px", background: "white" }} />}
    </div>
    <span style={{ fontSize: "14px", color: checked ? "#1f2937" : "#6b7280", fontWeight: checked ? "600" : "400" }}>{label}</span>
  </div>
);

// 전체화면 3D 뷰어
const FullScreen3DViewer = ({ property, onClose, onInterior }) => {
  const [comments, setComments] = useState([
    { text: "채광이 정말 좋네요! 낮에 불 안 켜도 될 듯", user: "익명1", date: "2분 전" },
    { text: "수압은 어떤가요?", user: "익명2", date: "10분 전" },
  ]);
  const [input, setInput] = useState("");

  const addComment = () => {
    if (!input.trim()) return;
    setComments([...comments, { text: input, user: `나`, date: "방금" }]);
    setInput("");
  };

  return (
    <div style={{ position: "fixed", top: 0, left: 0, width: "100%", height: "100%", background: "black", zIndex: 100, display: "flex", flexDirection: "column" }}>
      
      {/* 상단 바 */}
      <div style={{ padding: "16px 24px", background: "rgba(0,0,0,0.8)", color: "white", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <button onClick={onClose} style={{ background: "transparent", border: "none", color: "white", cursor: "pointer" }}><ChevronLeft size={24} /></button>
          <div>
            <div style={{ fontSize: "18px", fontWeight: "bold" }}>{property.address}</div>
            <div style={{ fontSize: "13px", opacity: 0.8 }}>{property.type} · {property.area} · {property.floor}층</div>
          </div>
        </div>
        <div style={{ display: "flex", gap: "12px" }}>
           <button onClick={onInterior} style={{ background: "#8b5cf6", color: "white", border: "none", padding: "8px 16px", borderRadius: "8px", fontWeight: "bold", cursor: "pointer", display: "flex", alignItems: "center", gap: "6px" }}>
             <Armchair size={16} /> 3D 인테리어 하기
           </button>
        </div>
      </div>

      <div style={{ flex: 1, display: "flex", overflow: "hidden" }}>
        {/* 메인 3D 뷰어 */}
        <div style={{ flex: 1, position: "relative", background: "#111" }}>
          <iframe src={property.lumaUrl} style={{ width: "100%", height: "100%", border: "none" }} title="Full 3D" />
          
          <div style={{ position: "absolute", top: 20, left: 20, background: "rgba(0, 0, 0, 0.7)", backdropFilter: "blur(10px)", padding: "16px", borderRadius: "12px", color: "white", width: "240px" }}>
            <div style={{ fontSize: "14px", fontWeight: "bold", marginBottom: "12px", display: "flex", alignItems: "center", gap: "6px" }}>
              <Box size={16} color="#3b82f6" /> 메타포트 공간 데이터
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              <DataButton icon={<Ruler size={14} />} text="거리/치수 측정 모드" />
              <DataButton icon={<FileText size={14} />} text="CAD 도면 다운로드" />
              <DataButton icon={<Save size={14} />} text="측정 데이터 저장" active />
            </div>
          </div>
        </div>

        {/* 우측 댓글 및 소통 패널 */}
        <div style={{ width: "320px", background: "white", borderLeft: "1px solid #e5e7eb", display: "flex", flexDirection: "column" }}>
          <div style={{ padding: "16px", borderBottom: "1px solid #f3f4f6", fontWeight: "bold", display: "flex", alignItems: "center", gap: "6px" }}>
            <MessageCircle size={18} /> 실시간 매물 톡
          </div>
          <div style={{ flex: 1, padding: "16px", overflowY: "auto", background: "#f9fafb" }}>
            {comments.map((c, i) => (
              <div key={i} style={{ marginBottom: "12px" }}>
                <div style={{ display:"flex", justifyContent:"space-between", fontSize: "12px", color: "#6b7280", marginBottom: "2px" }}>
                    <span style={{fontWeight:"bold"}}>{c.user}</span>
                    <span>{c.date}</span>
                </div>
                <div style={{ background: "white", padding: "8px 12px", borderRadius: "0 12px 12px 12px", boxShadow: "0 1px 2px rgba(0,0,0,0.05)", fontSize: "14px", display: "inline-block" }}>{c.text}</div>
              </div>
            ))}
          </div>
          <div style={{ padding: "12px", borderTop: "1px solid #e5e7eb", display: "flex", gap: "8px" }}>
            <input 
              type="text" 
              value={input} 
              onChange={(e) => setInput(e.target.value)} 
              onKeyPress={(e) => e.key === 'Enter' && addComment()}
              placeholder="질문이나 후기를 남겨주세요" 
              style={{ flex: 1, padding: "10px", borderRadius: "8px", border: "1px solid #d1d5db", outline: "none", fontSize: "14px" }} 
            />
            <button onClick={addComment} style={{ background: "#2563eb", color: "white", border: "none", borderRadius: "8px", width: "40px", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Send size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const DataButton = ({ icon, text, active }) => (
  <button style={{ 
    display: "flex", alignItems: "center", gap: "8px", width: "100%", padding: "8px 12px", 
    borderRadius: "6px", border: active ? "1px solid #3b82f6" : "1px solid #4b5563", 
    background: active ? "rgba(59, 130, 246, 0.2)" : "transparent", 
    color: active ? "#60a5fa" : "#9ca3af", fontSize: "12px", cursor: "pointer", textAlign: "left" 
  }}>
    {icon} {text}
  </button>
);

// 로그인 페이지
const LoginPage = ({ onLogin }) => (
    <div style={{ height: "100%", display: "flex", justifyContent: "center", alignItems: "center", background: "#eef2ff" }}>
      <div style={{ background: "white", padding: 24, borderRadius: 16, boxShadow: "0 10px 30px rgba(0,0,0,0.15)", width: 360, boxSizing: "border-box" }}>
        <div style={{ textAlign: "center", marginBottom: 24 }}>
          <Home size={40} color="#2563eb" style={{ marginBottom: 8 }} />
          <div style={{ fontSize: 24, fontWeight: 700, color: "#1f2937" }}>로그인</div>
          <div style={{ fontSize: 14, color: "#6b7280", marginTop: 4 }}>UOS 3D Realty 시작하기</div>
        </div>
        <input type="email" placeholder="이메일" style={{ width: "100%", padding: "12px", borderRadius: 8, border: "1px solid #d1d5db", marginBottom: 12, boxSizing: "border-box", fontSize: "14px", outline: "none" }} />
        <input type="password" placeholder="비밀번호" style={{ width: "100%", padding: "12px", borderRadius: 8, border: "1px solid #d1d5db", marginBottom: 20, boxSizing: "border-box", fontSize: "14px", outline: "none" }} />
        <button onClick={onLogin} style={{ width: "100%", padding: "12px", borderRadius: 8, border: "none", background: "#2563eb", color: "white", fontWeight: 700, fontSize: "16px", cursor: "pointer", boxSizing: "border-box", transition: "background 0.2s" }}>로그인</button>
      </div>
    </div>
);

// 마이페이지 (탭 기능 추가)
const MyPage = ({ onLogout }) => {
    const [tab, setTab] = useState("uploads"); // uploads, interiors, comments

    return (
        <div style={{ padding: "40px", maxWidth: "800px", margin: "0 auto", height: "100%", boxSizing: "border-box", overflowY: "auto" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "30px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
                  <div style={{ width: "64px", height: "64px", borderRadius: "50%", background: "#eff6ff", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <User size={32} color="#2563eb" />
                  </div>
                  <div>
                      <div style={{ fontSize: "20px", fontWeight: "700" }}>김시립님</div>
                      <div style={{ fontSize: "14px", color: "#6b7280" }}>user@uos.ac.kr</div>
                  </div>
              </div>
              <button onClick={onLogout} style={{ padding: "8px 16px", borderRadius: "8px", border: "1px solid #fee2e2", background: "#fee2e2", color: "#ef4444", fontWeight: "600", cursor: "pointer", display: "flex", gap: "6px" }}>
                 <LogOut size={16} /> 로그아웃
              </button>
          </div>

          {/* 탭 버튼 */}
          <div style={{ display: "flex", gap: "10px", marginBottom: "20px", borderBottom: "1px solid #e5e7eb" }}>
             <TabButton label="내가 올린 매물" active={tab==="uploads"} onClick={() => setTab("uploads")} icon={<Home size={16}/>} />
             <TabButton label="저장된 인테리어" active={tab==="interiors"} onClick={() => setTab("interiors")} icon={<Armchair size={16}/>} />
             <TabButton label="활동 내역 (댓글)" active={tab==="comments"} onClick={() => setTab("comments")} icon={<MessageSquare size={16}/>} />
          </div>

          <div style={{ background: "white", borderRadius: "16px", padding: "24px", boxShadow: "0 4px 12px rgba(0,0,0,0.05)", minHeight: "300px" }}>
             {tab === "uploads" && (
                 <div>
                     <h3 style={{ fontSize: "16px", fontWeight: "700", marginBottom: "16px" }}>등록한 매물 (2건)</h3>
                     <MyItem title="동대문구 휘경동 293-94" desc="원룸 · 월세 1000/60" status="게시중" />
                     <MyItem title="동대문구 전농동 123-45" desc="오피스텔 · 전세 1억 5000" status="검토중" color="orange" />
                 </div>
             )}
             {tab === "interiors" && (
                 <div>
                     <h3 style={{ fontSize: "16px", fontWeight: "700", marginBottom: "16px" }}>내 3D 인테리어 프로젝트</h3>
                     <MyItem title="휘경동 원룸 배치 1안" desc="2025.12.01 수정됨" status="편집하기" />
                     <MyItem title="거실 가구 배치 시뮬레이션" desc="2025.11.28 수정됨" status="편집하기" />
                 </div>
             )}
             {tab === "comments" && (
                 <div>
                     <h3 style={{ fontSize: "16px", fontWeight: "700", marginBottom: "16px" }}>내가 쓴 댓글</h3>
                     <MyComment title="전농동 래미안 크레시티" comment="혹시 주차 공간은 넉넉한가요?" date="2025.12.02" />
                     <MyComment title="휘경동 11-22 투룸" comment="채광이 너무 좋아보이네요! 방문 예약 가능할까요?" date="2025.11.30" />
                 </div>
             )}
          </div>
        </div>
    );
};

const TabButton = ({ label, active, onClick, icon }) => (
    <button onClick={onClick} style={{ 
        padding: "12px 16px", border: "none", background: "transparent", 
        borderBottom: active ? "3px solid #2563eb" : "3px solid transparent",
        color: active ? "#2563eb" : "#6b7280", fontWeight: active ? "700" : "500",
        cursor: "pointer", display: "flex", gap: "6px", alignItems: "center"
    }}>
        {icon} {label}
    </button>
);

const MyItem = ({ title, desc, status, color = "blue" }) => (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "16px", borderBottom: "1px solid #f3f4f6" }}>
        <div>
            <div style={{ fontWeight: "600", fontSize: "15px", marginBottom: "4px" }}>{title}</div>
            <div style={{ fontSize: "13px", color: "#6b7280" }}>{desc}</div>
        </div>
        <div style={{ fontSize: "12px", fontWeight: "bold", color: color === "blue" ? "#2563eb" : "#f59e0b", background: color === "blue" ? "#eff6ff" : "#fef3c7", padding: "4px 8px", borderRadius: "6px" }}>
            {status}
        </div>
    </div>
);

const MyComment = ({ title, comment, date }) => (
    <div style={{ padding: "16px", borderBottom: "1px solid #f3f4f6" }}>
        <div style={{ fontSize: "13px", color: "#6b7280", marginBottom: "4px" }}>{title}</div>
        <div style={{ fontSize: "15px", fontWeight: "500", marginBottom: "4px" }}>"{comment}"</div>
        <div style={{ fontSize: "12px", color: "#9ca3af" }}>{date}</div>
    </div>
);

// 매물 등록 페이지
const AddPropertyPage = () => (
  <div style={{ padding: "40px", maxWidth: "600px", margin: "0 auto", overflowY: "auto", height: "100%" }}>
    <h2 style={{ fontSize: "24px", fontWeight: "800", marginBottom: "8px" }}>내 매물 내놓기</h2>
    <p style={{ color: "#6b7280", marginBottom: "32px" }}>스마트폰으로 촬영한 3D 스캔 데이터가 있다면 업로드해주세요.</p>

    <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
      <InputGroup label="주소" placeholder="예: 동대문구 휘경동 123" />
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
        <InputGroup label="거래 종류" placeholder="월세 / 전세 / 매매" />
        <InputGroup label="가격" placeholder="예: 1000/60" />
      </div>
      <InputGroup label="Luma AI / Matterport URL" placeholder="https://..." />
      
      <div>
        <label style={labelStyle}>사진 업로드</label>
        <div style={{ border: "2px dashed #d1d5db", borderRadius: "12px", padding: "40px", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", color: "#9ca3af", cursor: "pointer", background: "#f9fafb" }}>
          <Upload size={32} style={{ marginBottom: "8px" }} />
          <span style={{ fontSize: "14px" }}>클릭하여 사진 또는 3D 파일 업로드</span>
        </div>
      </div>

      <button style={{ ...btnStyle("primary"), padding: "16px", fontSize: "16px", marginTop: "16px" }}>매물 등록하기</button>
    </div>
  </div>
);

// 3D 인테리어 시뮬레이션 페이지
const InteriorPage = () => (
  <div style={{ height: "100%", display: "flex", flexDirection: "column" }}>
    <div style={{ padding: "20px", borderBottom: "1px solid #e5e7eb", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <div>
        <h2 style={{ fontSize: "20px", fontWeight: "800", marginBottom: "4px" }}>3D 인테리어 시뮬레이션</h2>
        <p style={{ fontSize: "14px", color: "#6b7280" }}>도면 데이터를 기반으로 가구를 배치해보세요.</p>
      </div>
      <button style={btnStyle("primary")}>배치 저장하기</button>
    </div>
    
    <div style={{ flex: 1, display: "flex", background: "#f3f4f6" }}>
      {/* 사이드바: 가구 목록 */}
      <div style={{ width: "240px", background: "white", padding: "16px", borderRight: "1px solid #e5e7eb" }}>
        <div style={{ fontWeight: "bold", marginBottom: "16px", display: "flex", alignItems: "center", gap: "6px" }}><Armchair size={18} /> 가구 라이브러리</div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
          {["침대", "소파", "책상", "의자", "조명", "수납장"].map(item => (
            <div key={item} style={{ padding: "16px", border: "1px solid #e5e7eb", borderRadius: "8px", textAlign: "center", fontSize: "13px", cursor: "pointer", background: "#f9fafb" }}>
              <div style={{ width: "24px", height: "24px", background: "#d1d5db", margin: "0 auto 8px", borderRadius: "4px" }}></div>
              {item}
            </div>
          ))}
        </div>
      </div>

      {/* 캔버스 영역 */}
      <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", position: "relative" }}>
        <div style={{ width: "80%", height: "80%", border: "2px dashed #9ca3af", borderRadius: "20px", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", color: "#6b7280" }}>
          <Grid size={48} style={{ opacity: 0.2, marginBottom: "16px" }} />
          <div style={{ fontSize: "18px", fontWeight: "bold" }}>도면 불러오는 중...</div>
          <div style={{ fontSize: "14px", marginTop: "8px" }}>측정된 공간 데이터 위에 가구를 드래그하세요.</div>
        </div>
      </div>
    </div>
  </div>
);

// 스타일 유틸
const btnStyle = (type) => ({
  background: type === "primary" ? "#2563eb" : "white",
  color: type === "primary" ? "white" : "#374151",
  border: type === "primary" ? "none" : "1px solid #d1d5db",
  padding: "8px 16px",
  borderRadius: "8px",
  fontWeight: "600",
  cursor: "pointer",
  display: "flex",
  alignItems: "center",
  gap: "6px",
  fontSize: "14px"
});

const InputGroup = ({ label, placeholder }) => (
  <div>
    <label style={labelStyle}>{label}</label>
    <input type="text" placeholder={placeholder} style={{ width: "100%", padding: "12px", borderRadius: "8px", border: "1px solid #d1d5db", outline: "none", boxSizing: "border-box" }} />
  </div>
);

const labelStyle = { display: "block", fontSize: "14px", fontWeight: "600", color: "#374151", marginBottom: "8px" };

export default UOSRoomFinder;
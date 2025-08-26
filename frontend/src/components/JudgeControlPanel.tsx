'use client';

import { useState } from 'react';
import BarrierControl from './BarrierControl';

export default function JudgeControlPanel() {
  // Scoring state
  const [scores, setScores] = useState({
    slamImplementation: 3,
    diseaseDetection: 4,
    autonomousNavigation: 0,
    mechanicalDesign: 0,
    teamCollaboration: 0,
  });

  // Gantry Object state
  const [selectedObject, setSelectedObject] = useState<'blue' | 'golden' | null>(null);

  // Weeding Area state
  const [selectedImage, setSelectedImage] = useState<string>('healthy1');

  const handleScoreChange = (category: keyof typeof scores, score: number) => {
    setScores(prev => ({ ...prev, [category]: score }));
  };

  const handleObjectSelect = (object: 'blue' | 'golden') => {
    setSelectedObject(object);
  };

  const handleImageSelect = (imageId: string) => {
    setSelectedImage(imageId);
  };

  const ScoreCircle = ({ value, isActive, onClick }: { value: number; isActive: boolean; onClick: () => void }) => (
    <button
      className={`w-14 h-14 rounded-full flex items-center justify-center font-bold text-xl transition-all duration-200 ${
        isActive 
          ? 'bg-[#FFA500] text-white shadow-lg' 
          : 'bg-[#3A3F45] text-[#A0A0A0] border border-[#5A5F65] hover:bg-[#4A4F55]'
      }`}
      style={{ fontFamily: 'Roboto' }}
    onClick={onClick}
  >
    {value}
    </button>
  );

  const ScoringRow = ({ title, activeScore, onScoreChange }: { title: string; activeScore: number; onScoreChange: (score: number) => void }) => (
    <div className="flex items-center justify-between py-8">
      <h3 
        className="text-2xl font-semibold text-[#FF6B35]"
        style={{ fontFamily: 'Orbitron' }}
      >
        {title}
      </h3>
      <div className="flex items-center space-x-20">
        <span 
          className="text-[#A0A0A0] text-xl mr-[10px]"
          style={{ fontFamily: 'Roboto' }}
        >
          Points
        </span>
        <div className="flex space-x-[10px]">
      {[1, 2, 3, 4, 5].map((score) => (
        <ScoreCircle
          key={score}
          value={score}
          isActive={activeScore === score}
          onClick={() => onScoreChange(score)}
        />
      ))}
    </div>
    </div>
  </div>
);

  return (
    <div className="relative min-h-screen">
      {/* Left Section: Scoring Panel */}
      <div 
        className="bg-[#2A2E34] rounded-xl shadow-2xl absolute"
        style={{
          left: '100px',
          width: '700px',
          height: '400px',
          padding: '40px 50px',
          marginTop: '50px'
        }}
      >
        <h2 
          className="text-center mb-12"
          style={{
            color: '#F3F4F6',
            fontFamily: 'Orbitron',
            fontSize: '36px',
            fontStyle: 'normal',
            fontWeight: 700,
            lineHeight: '40px'
          }}
        >
          Scoring Panel - Team Gamma
        </h2>
        <div className="border-b-2 border-[#FF6B35] mb-12"></div>
        
        <div className="space-y-12">
          <ScoringRow
            title="SLAM Implementation"
            activeScore={scores.slamImplementation}
            onScoreChange={(score) => handleScoreChange('slamImplementation', score)}
          />
          <ScoringRow
            title="Disease Detection Accuracy"
            activeScore={scores.diseaseDetection}
            onScoreChange={(score) => handleScoreChange('diseaseDetection', score)}
          />
          <ScoringRow
            title="Autonomous Navigation"
            activeScore={scores.autonomousNavigation}
            onScoreChange={(score) => handleScoreChange('autonomousNavigation', score)}
          />
          <ScoringRow
            title="Mechanical Design"
            activeScore={scores.mechanicalDesign}
            onScoreChange={(score) => handleScoreChange('mechanicalDesign', score)}
          />
          <ScoringRow
            title="Team Collaboration"
            activeScore={scores.teamCollaboration}
            onScoreChange={(score) => handleScoreChange('teamCollaboration', score)}
          />
        </div>
      </div>

      {/* Right Section: Game Status */}
      <div 
        style={{
          backgroundColor: '#1F2937',
          padding: '32px',
          borderRadius: '8px',
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
          display: 'flex',
          flexDirection: 'column',
          height: 'fit-content',
          position: 'absolute',
          left: '1000px',
          width: '400px',
          marginTop: '50px'
        }}
      >
        {/* Header with live indicator */}
                  <div style={{ display: 'flex', alignItems: 'center', marginBottom: '24px', borderBottom: '2px solid #FF6B35', paddingBottom: '16px' }}>
          <div 
            style={{
              width: '12px',
              height: '12px',
              borderRadius: '50%',
              background: '#EF4444',
              marginRight: '16px',
              boxShadow: '0 0 10px rgba(239, 68, 68, 0.5)'
            }}
          ></div>
          <h2 
            style={{
              color: '#F3F4F6',
              fontFamily: 'Orbitron',
              fontSize: '30px',
              fontStyle: 'normal',
              fontWeight: 700,
              lineHeight: '36px'
            }}
          >
            Game Status
          </h2>
        </div>
        
        <div style={{ flexGrow: 1, display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div>
            <h3 
              style={{
                color: '#D1D5DB',
                fontFamily: 'Orbitron',
                fontSize: '20px',
                fontStyle: 'normal',
                fontWeight: 700,
                lineHeight: '28px',
                marginBottom: '12px'
              }}
            >
              Presentation Round (1 of 1)
            </h3>
            <div 
              style={{
                backgroundColor: '#4B5563',
                padding: '12px',
                borderRadius: '8px',
                display: 'flex',
                flexDirection: 'column',
                gap: '8px'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                <p 
                  style={{
                    color: '#FF6B35',
                    fontFamily: 'Roboto',
                    fontSize: '20px',
                    fontStyle: 'normal',
                    fontWeight: 600,
                    lineHeight: '28px'
                  }}
                >
                  Current Team:
                </p>
                <p 
                  style={{
                    color: '#FFFFFF',
                    fontFamily: 'Orbitron',
                    fontSize: '30px',
                    fontStyle: 'normal',
                    fontWeight: 700,
                    lineHeight: '36px'
                  }}
                >
                  Team Gamma
                </p>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                <p 
                  style={{
                    color: '#9CA3AF',
                    fontFamily: 'Roboto',
                    fontSize: '20px',
                    fontStyle: 'normal',
                    fontWeight: 600,
                    lineHeight: '28px'
                  }}
                >
                  Time Left:
                </p>
                <p 
                  style={{
                    color: '#EF4444',
                    fontFamily: 'Orbitron',
                    fontSize: '30px',
                    fontStyle: 'normal',
                    fontWeight: 700,
                    lineHeight: '36px'
                  }}
                >
                  04:12
                </p>
              </div>
            </div>
          </div>

          <div style={{ borderTop: '1px solid #4B5563', margin: '12px 0' }}></div>

          <div>
            <h3 
              style={{
                color: '#D1D5DB',
                fontFamily: 'Orbitron',
                fontSize: '20px',
                fontStyle: 'normal',
                fontWeight: 700,
                lineHeight: '28px',
                marginBottom: '12px'
              }}
            >
              Team Scores
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {[
                { name: 'Team Alpha', score: 12500, color: '#FF6B35', width: '65%' },
                { name: 'Team Beta', score: 9800, color: '#F59E0B', width: '50%' },
                { name: 'Team Gamma', score: 15200, color: '#10B981', width: '85%' },
                { name: 'Team Delta', score: 7100, color: '#EC4899', width: '40%' },
                { name: 'Team Epsilon', score: 11300, color: '#F87171', width: '60%' },
                { name: 'Team Zeta', score: 13900, color: '#8B5CF6', width: '75%' }
              ].map((team, index) => (
                <div key={index}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '3px' }}>
                    <p 
                      style={{
                        color: team.color,
                        fontFamily: 'Roboto',
                        fontSize: '20px',
                        fontStyle: 'normal',
                        fontWeight: 600,
                        lineHeight: '28px'
                      }}
                    >
                      {team.name}
                    </p>
                    <p 
                      style={{
                        color: '#FFFFFF',
                        fontFamily: 'Orbitron',
                        fontSize: '30px',
                        fontStyle: 'normal',
                        fontWeight: 700,
                        lineHeight: '36px'
                      }}
                    >
                      {team.score.toLocaleString()}
                    </p>
                  </div>
                  <div 
                    style={{
                      width: '100%',
                      backgroundColor: '#4B5563',
                      borderRadius: '9999px',
                      height: '12px'
                    }}
                  >
                    <div 
                      style={{
                        backgroundColor: team.color,
                        height: '12px',
                        borderRadius: '9999px',
                        width: team.width
                      }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div style={{ borderTop: '1px solid #4B5563', margin: '12px 0' }}></div>

          <div>
            <h3 
              style={{
                color: '#D1D5DB',
                fontFamily: 'Orbitron',
                fontSize: '20px',
                fontStyle: 'normal',
                fontWeight: 700,
                lineHeight: '28px',
                marginBottom: '12px'
              }}
            >
              Match Details
            </h3>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '8px', color: '#9CA3AF', fontSize: '18px' }}>
              <li style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span style={{ display: 'flex', alignItems: 'center' }}>
                  <img 
                    src="/timetaken.png"
                    alt="Timer icon"
                    style={{
                      width: '20px',
                      height: '20px',
                      marginRight: '8px',
                      filter: 'brightness(0) saturate(100%) invert(85%) sepia(100%) saturate(1000%) hue-rotate(180deg) brightness(1) contrast(1)'
                    }}
                  />
                  Total Time/Team:
                </span>
                <span 
                  style={{
                    fontFamily: 'Orbitron',
                    fontWeight: 700,
                    fontSize: '20px',
                    color: '#FFFFFF'
                  }}
                >
                  05:00
                </span>
              </li>
              <li style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span style={{ display: 'flex', alignItems: 'center' }}>
                  <img 
                    src="/round.png"
                    alt="Round icon"
                    style={{
                      width: '20px',
                      height: '20px',
                      marginRight: '8px',
                      filter: 'brightness(0) saturate(100%) invert(85%) sepia(100%) saturate(1000%) hue-rotate(180deg) brightness(1) contrast(1)'
                    }}
                  />
                  Round:
                </span>
                <span 
                  style={{
                    fontWeight: 700,
                    fontSize: '20px',
                    color: '#FFFFFF'
                  }}
                >
                  1 / 1
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div style={{ marginTop: 'auto', paddingTop: '32px' }}>
          <button 
            style={{
              width: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '16px 24px',
              fontWeight: 700,
              borderRadius: '8px',
              transition: 'all 0.3s ease',
              backgroundColor: '#FF6B35',
              color: '#000000',
              boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
              fontSize: '20px',
              border: 'none',
              cursor: 'pointer'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.boxShadow = '0 20px 25px -5px rgba(0, 0, 0, 0.1)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.boxShadow = '0 10px 15px -3px rgba(0, 0, 0, 0.1)';
            }}
          >
            <img 
              src="/finalize_game.png"
              alt="Finalize game icon"
              style={{
                width: '24px',
                height: '24px',
                marginRight: '8px',
                filter: 'brightness(0) saturate(100%)'
              }}
            />
            FINALIZE GAME
          </button>
        </div>
      </div>
      
      {/* Barrier Control Section */}
      <BarrierControl />
      
      {/* Two-Column Layout: Gantry Object and Weeding Area */}
      <div 
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '48px',
          position: 'absolute',
          left: '100px',
          top: '1000px',
          width: '800px',
          height: '480px',
          marginTop: '150px'
        }}
      >
        {/* Gantry Object Section */}
        <section 
          style={{
            backgroundColor: '#374151',
            padding: '32px',
            height: '480px',
            borderRadius: '8px',
            boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)'
          }}
        >
          <h2 
            style={{
              color: '#F3F4F6',
              fontFamily: 'Orbitron',
              fontSize: '36px',
              fontStyle: 'normal',
              fontWeight: 700,
              lineHeight: '40px',
              marginBottom: '24px',
              borderBottom: '2px solid #22D3EE',
              paddingBottom: '12px'
            }}
          >
            Gantry Object
          </h2>
          <p 
            style={{
              color: '#9CA3AF',
              marginBottom: '24px',
              fontSize: '16px',
              lineHeight: '24px'
            }}
          >
            Select the color of the object to pick.
          </p>
          <div 
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '16px'
            }}
          >
            <button 
              onClick={() => handleObjectSelect('blue')}
              style={{
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'flex-start',
                padding: '16px',
                borderRadius: '8px',
                backgroundColor: '#2563EB',
                transition: 'all 0.3s ease',
                border: selectedObject === 'blue' ? '2px solid #93C5FD' : '2px solid transparent',
                cursor: 'pointer'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#3B82F6';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = '#2563EB';
              }}
            >
              <img 
                src="/category.png"
                alt="Category icon"
                style={{
                  width: '36px',
                  height: '36px',
                  marginRight: '16px',
                  filter: 'brightness(0) invert(1)'
                }}
              />
              <span 
                style={{
                  color: 'white',
                  fontWeight: 700,
                  fontSize: '20px'
                }}
              >
                BLUE OBJECT
              </span>
            </button>
            <button 
              onClick={() => handleObjectSelect('golden')}
              style={{
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'flex-start',
                padding: '16px',
                borderRadius: '8px',
                backgroundColor: '#EAB308',
                transition: 'all 0.3s ease',
                border: selectedObject === 'golden' ? '2px solid #FDE047' : '2px solid transparent',
                cursor: 'pointer'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#F59E0B';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = '#EAB308';
              }}
            >
              <img 
                src="/star.png"
                alt="Star icon"
                style={{
                  width: '36px',
                  height: '36px',
                  marginRight: '16px'
                }}
              />
              <span 
                style={{
                  color: 'black',
                  fontWeight: 700,
                  fontSize: '20px'
                }}
              >
                GOLDEN OBJECT
              </span>
            </button>
          </div>
        </section>

        {/* Weeding Area Section */}
        <section 
          style={{
            backgroundColor: '#374151',
            padding: '32px',
            borderRadius: '8px',
            boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)'
          }}
        >
          <h2 
            style={{
              color: '#F3F4F6',
              fontFamily: 'Orbitron',
              fontSize: '36px',
              fontStyle: 'normal',
              fontWeight: 700,
              lineHeight: '40px',
              marginBottom: '24px',
              borderBottom: '2px solid #FF6B35',
              paddingBottom: '12px'
            }}
          >
            Weeding Area
          </h2>
          <p 
            style={{
              color: '#9CA3AF',
              marginBottom: '24px',
              fontSize: '16px',
              lineHeight: '24px'
            }}
          >
            Select an image to send to the field.
          </p>
          <div 
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '16px'
            }}
          >
            {/* Healthy 1 */}
            <div 
              onClick={() => handleImageSelect('healthy1')}
              style={{
                backgroundColor: '#4B5563',
                borderRadius: '8px',
                overflow: 'hidden',
                cursor: 'pointer',
                border: selectedImage === 'healthy1' ? '2px solid #FF6B35' : '2px solid transparent'
              }}
            >
              <img 
                alt="Healthy green plant with vibrant leaves" 
                style={{
                  width: '100%',
                  height: '128px',
                  objectFit: 'cover'
                }}
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBTgc-gVyMIy89DhZitZ_lxlm7RZ592zw_HBFPfGOFFosPnw2d0NZGZ-3SjJ-RzlFiqVRWlsAjWls1n5W3s9e0xwCSLhNiTFpok1XrvHxgCMdnQu-nGdAq55u3OEiWLmLIHtIfMZYNrCfJJJZwlbY79eoUwR36i0sUf_UQk8Ht3XQgM53da9PE5PAKS5iL5-Gv5WQo7fVCN3eAwdCjp2EaAE5dpFwrdNc80htNWLK7wHMBrMu-q5aNcjRawVLAsU7rHRLDup2B5m4E"
              />
              <div 
                style={{
                  padding: '12px',
                  textAlign: 'center'
                }}
              >
                <p 
                  style={{
                    fontWeight: 600,
                    fontSize: '14px',
                    color: '#F3F4F6'
                  }}
                >
                  Healthy 1
                </p>
              </div>
            </div>

            {/* Diseased 1 */}
            <div 
              onClick={() => handleImageSelect('diseased1')}
              style={{
                backgroundColor: '#4B5563',
                borderRadius: '8px',
                overflow: 'hidden',
                cursor: 'pointer',
                border: selectedImage === 'diseased1' ? '2px solid #FF6B35' : '2px solid transparent'
              }}
            >
              <img 
                alt="Plant with yellowing leaves showing signs of disease" 
                style={{
                  width: '100%',
                  height: '128px',
                  objectFit: 'cover'
                }}
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuArC7FSGT6lIHyfxyUbT6JfNSmmWCvT5Ew5zdjp3nzdgXRHrDwY7ZoARKnPZ4yc3DtInH7K_u96wFKGSbZYbiof47ugVrqhHhcWxP0h3rTNox44hkFr0eMdsJWzjwBe70yGRd0coM0O-Qr3i-ukbJ2O5LvCVw82oM3n--Sf__Uu6D3Ax8nxq6gtBb8tlq4XQ7qSnldwCFvXp8y1AcfrMrPNCOXbEwWJaDsF7tZOwu4dExiUByPliQ5z-xJMC4NaDUcUsKNQMAF84oU"
              />
              <div 
                style={{
                  padding: '12px',
                  textAlign: 'center'
                }}
              >
                <p 
                  style={{
                    fontWeight: 600,
                    fontSize: '14px',
                    color: '#F3F4F6'
                  }}
                >
                  Diseased 1
                </p>
              </div>
            </div>

            {/* Healthy 2 */}
            <div 
              onClick={() => handleImageSelect('healthy2')}
              style={{
                backgroundColor: '#4B5563',
                borderRadius: '8px',
                overflow: 'hidden',
                cursor: 'pointer',
                border: selectedImage === 'healthy2' ? '2px solid #FF6B35' : '2px solid transparent'
              }}
            >
              <img 
                alt="A lush, healthy plant with strong stems" 
                style={{
                  width: '100%',
                  height: '128px',
                  objectFit: 'cover'
                }}
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBdSMkZhz9wIl9hXvYSxR5E3EuZeBkxmKIWrUJq4AhuWPqqesL4QwjvkFy8tP-yD-puAceDAKupuNwARvLwwu-6UCsSCMJA4fq0pZie3GO5cHiDgodVW8FjI-v71g1r9sjiNtGSpigODqQNd_zWXgI4xQK8a6WPh4cI-XXds8Hn7kbyzFCotQXYhIs8-CWX1L3q1Kt24MRRskN33oYIKWdPE_KfJ64s4mugl_UwbTMJizuNxz_eT2M9N6wwXmF3x6jj2zQTWYcV9bw"
              />
              <div 
                style={{
                  padding: '12px',
                  textAlign: 'center'
                }}
              >
                <p 
                  style={{
                    fontWeight: 600,
                    fontSize: '14px',
                    color: '#F3F4F6'
                  }}
                >
                  Healthy 2
                </p>
              </div>
            </div>

            {/* Diseased 2 */}
            <div 
              onClick={() => handleImageSelect('diseased2')}
              style={{
                backgroundColor: '#4B5563',
                borderRadius: '8px',
                overflow: 'hidden',
                cursor: 'pointer',
                border: selectedImage === 'diseased2' ? '2px solid #FF6B35' : '2px solid transparent'
              }}
            >
              <img 
                alt="Plant with brown spots and wilting leaves" 
                style={{
                  width: '100%',
                  height: '128px',
                  objectFit: 'cover'
                }}
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCXR76yLFtVnkuhfUY5FvhfsKz9QQzGiWwAgRITB8irh9LnftxC1eMe5nwryH_0c6EXnt3BhkC2R2cLzlPNLPySo6LSOzKioLQa4UvLiYANL0C6AyhpI2ELQwK--kibfOuLFiH6J2dFzFmQFWOXN4j_IdJKbcVM3YHa3owufQi5xC2rmDXs-2Oz-7nowitWh-6qoLoBMv6o5tu-KWvfvj_mKvyieC4PeBZxoWsEoXE-BYcWGXoARErZ1HZeixsG79S4wlf40oA09-s"
              />
              <div 
                style={{
                  padding: '12px',
                  textAlign: 'center'
                }}
              >
                <p 
                  style={{
                    fontWeight: 600,
                    fontSize: '14px',
                    color: '#F3F4F6'
                  }}
                >
                  Diseased 2
                </p>
              </div>
            </div>

            {/* Healthy 3 */}
            <div 
              onClick={() => handleImageSelect('healthy3')}
              style={{
                backgroundColor: '#4B5563',
                borderRadius: '8px',
                overflow: 'hidden',
                cursor: 'pointer',
                border: selectedImage === 'healthy3' ? '2px solid #FF6B35' : '2px solid transparent'
              }}
            >
              <img 
                alt="Another healthy plant with full leaves" 
                style={{
                  width: '100%',
                  height: '128px',
                  objectFit: 'cover'
                }}
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDBG8pf0-3GUT6c0M87vb4LTC7G_6mklNuVylNmBVcvLxbNATaKA4pJOVTFvO2VoEHIZ1U1tPKFaXPVJAYFdJLM69XbMrP9d6amp4RFvnR6--sK4bX7RA-IYfOVxAFZg12VS1nFu9e_kzGt7Ki9tQCEBFXo1ZN7Tt-pC9j6QvW-7x-DpLm4GAfHIpVmIa3tIT5W94IWANLuOBlVY_C54H8lB6XGgZQZ-k2xQEzR2ndap7UvZLkofFvyxzQBfFeX-cMjE4PlC_6MCN4"
              />
              <div 
                style={{
                  padding: '12px',
                  textAlign: 'center'
                }}
              >
                <p 
                  style={{
                    fontWeight: 600,
                    fontSize: '14px',
                    color: '#F3F4F6'
                  }}
                >
                  Healthy 3
                </p>
              </div>
            </div>

            {/* Diseased 3 */}
            <div 
              onClick={() => handleImageSelect('diseased3')}
              style={{
                backgroundColor: '#4B5563',
                borderRadius: '8px',
                overflow: 'hidden',
                cursor: 'pointer',
                border: selectedImage === 'diseased3' ? '2px solid #FF6B35' : '2px solid transparent'
              }}
            >
              <img 
                alt="Another diseased plant with signs of decay" 
                style={{
                  width: '100%',
                  height: '128px',
                  objectFit: 'cover'
                }}
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCQRhET6e1EqBTPpZs4CnaXV3sIwfLxPvkjqh0IGBZk0tdQfTP3DDDo8iMdWGYrwHLcETA1QZgllhFPjjFK5k4_28PNk8wFmvXU2S3VpxjwJoLLazaaty1ct-PirvCbghPwY1-W0N4CeQHhp_iUTYm_UBH3TvFvE3R-W1zp4NwWEyH__-HI5oOZBKBtcRgMREjoUHv6hykUDTIpQdVN3rkoB9RLt4dj0wtsc_Lam3y_897MKdbVFlhxrPpFqSbBxUboaUkiE1_Dj2c"
              />
              <div 
                style={{
                  padding: '12px',
                  textAlign: 'center'
                }}
              >
                <p 
                  style={{
                    fontWeight: 600,
                    fontSize: '14px',
                    color: '#F3F4F6'
                  }}
                >
                  Diseased 3
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

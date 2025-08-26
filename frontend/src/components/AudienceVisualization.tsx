'use client';

import Image from 'next/image';
import { useTeams, useScores, useApiHealth } from '@/hooks/useApi';
import { Team, Score } from '@/types/api';

export default function AudienceVisualization() {
  // API hooks
  const { data: teams, loading: teamsLoading, error: teamsError } = useTeams();
  const { data: scores, loading: scoresLoading, error: scoresError } = useScores();
  const { data: apiHealth, loading: healthLoading, error: healthError } = useApiHealth();

  // Get current team (for demo, using first team)
  const currentTeam = teams && Array.isArray(teams) && teams.length > 0 ? teams[0] : null;
  
  // Get current team's score
  const currentTeamScore = scores && Array.isArray(scores) 
    ? scores.find((score: Score) => score.team_id === currentTeam?.id)?.value || 0
    : 0;

  // Calculate time elapsed (mock data for now)
  const timeElapsed = "02:37";
  const timeProgress = 55; // percentage

  return (
    <div className="relative flex justify-between min-h-screen">
      {/* Left Vertical Text */}
      <div className="flex items-center justify-center w-[140px]">
        <div 
          className="text-[60px] font-bold uppercase tracking-widest text-[#FF6B35] neon-glow"
          style={{ 
            fontFamily: 'Orbitron',
            writingMode: 'vertical-rl',
            textOrientation: 'mixed',
            transform: 'rotate(180deg)'
          }}
        >
          ROBOTICS DOJO
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex justify-center flex-1">
        {/* Left Section - SLAM and Video Feed */}
        <div className="space-y-[20px] mt-[30px]">
          {/* SLAM Section */}
          <div className="w-[580px] h-[280px] bg-[#1F2937] rounded-lg p-[10px]">
            <h2 className="text-[24px] font-bold text-[#FF6B35]" style={{ fontFamily: 'Orbitron' }}>
              SLAM
            </h2>
            <div style={{
              borderBottom: '2px solid #FF6B35',
              marginTop: '8px',
              borderRadius: '8px',
              background: '#1F2937',
              boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25), 0 0 0 0 rgba(0, 0, 0, 0.00), 0 0 0 0 rgba(0, 0, 0, 0.00)'
            }}></div>

            <div 
              className="w-[540px] h-[170px] rounded-lg overflow-hidden"
              style={{
                marginTop: '15px',
              }}
            >
              <div className="relative w-full h-full p-3 mt-[10px]">
                <Image
                  src="/slammap.png"
                  alt="SLAM Map"
                  fill
                  className="object-contain"
                  priority
                />
              </div>
            </div>
          </div>

          {/* Video Feed Section */}
          <div className="w-[580px] h-[280px] bg-[#1F2937] rounded-lg p-[10px]">
            <h2 className="text-[24px] font-bold text-[#FF6B35] mb-4" style={{ fontFamily: 'Orbitron' }}>
              Video Feed
            </h2>
            <div style={{
              borderBottom: '2px solid #FF6B35',
              marginTop: '8px',
              borderRadius: '8px',
              background: '#1F2937',
              boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25), 0 0 0 0 rgba(0, 0, 0, 0.00), 0 0 0 0 rgba(0, 0, 0, 0.00)'
            }}></div>
              <div className="relative w-[540px] h-[170px] p-3 mt-[10px]">
                <Image
                  src="/video_feed.png"
                  alt="Video Feed"
                  fill
                  className="object-contain"
                  priority
                />
              </div>
            </div>
          </div>

        {/* Right Section - Team Status */}
        <div className="ml-[40px] mt-[30px]">
          <aside style={{
            backgroundColor: '#1F2937',
            padding: '20px',
            borderRadius: '8px',
            boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
            width: '350px',
            height: '580px',
            display: 'flex',
            flexDirection: 'column'
          }}>
            <h2 style={{
              fontFamily: 'Orbitron',
              fontSize: '24px',
              fontWeight: 'bold',
              marginBottom: '16px',
              borderBottom: '2px solid #FF6B35',
              paddingBottom: '10px',
              color: 'white'
            }}>Team Status</h2>
            
            <div style={{ flexGrow: 1, display: 'flex', flexDirection: 'column', gap: '24px' }}>
              {/* Current Team */}
              <div>
                <h3 style={{
                  fontFamily: 'Orbitron',
                  fontSize: '16px',
                  fontWeight: 'bold',
                  marginBottom: '10px',
                  color: '#D1D5DB'
                }}>Current Team</h3>
                <div style={{
                  backgroundColor: '#374151',
                  padding: '14px',
                  borderRadius: '8px'
                }}>
                  {teamsLoading ? (
                    <p style={{
                      fontFamily: 'Orbitron',
                      fontSize: '16px',
                      color: '#9CA3AF',
                      textAlign: 'center',
                      margin: 0
                    }}>Loading...</p>
                  ) : teamsError ? (
                    <p style={{
                      fontFamily: 'Orbitron',
                      fontSize: '16px',
                      color: '#EF4444',
                      textAlign: 'center',
                      margin: 0
                    }}>Error: {teamsError}</p>
                  ) : currentTeam ? (
                    <p style={{
                      fontFamily: 'Orbitron',
                      fontSize: '28px',
                      fontWeight: 'bold',
                      color: '#FF6B35',
                      textAlign: 'center',
                      margin: 0
                    }}>{currentTeam.name}</p>
                  ) : (
                    <p style={{
                      fontFamily: 'Orbitron',
                      fontSize: '16px',
                      color: '#9CA3AF',
                      textAlign: 'center',
                      margin: 0
                    }}>No team data</p>
                  )}
                </div>
              </div>
              
              {/* Time Elapsed */}
              <div>
                <h3 style={{
                  fontFamily: 'Orbitron',
                  fontSize: '16px',
                  fontWeight: 'bold',
                  marginBottom: '10px',
                  color: '#D1D5DB'
                }}>Time Elapsed</h3>
                <div style={{
                  backgroundColor: '#374151',
                  padding: '14px',
                  borderRadius: '8px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '8px'
                }}>
                  <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'baseline'
                  }}>
                    <p style={{
                      fontWeight: '600',
                      color: '#9CA3AF',
                      fontSize: '14px',
                      margin: 0
                    }}>Time:</p>
                    <p style={{
                      fontFamily: 'Orbitron',
                      fontSize: '20px',
                      fontWeight: 'bold',
                      color: 'white',
                      margin: 0
                    }}>02:37</p>
                  </div>
                  <div style={{
                    width: '100%',
                    backgroundColor: '#4B5563',
                    borderRadius: '9999px',
                    height: '10px'
                  }}>
                    <div style={{
                      backgroundColor: '#10B981',
                      height: '10px',
                      borderRadius: '9999px',
                      width: '55%'
                    }}></div>
                  </div>
                </div>
              </div>
              
              {/* Score */}
              <div>
                <h3 style={{
                  fontFamily: 'Orbitron',
                  fontSize: '16px',
                  fontWeight: 'bold',
                  marginBottom: '10px',
                  color: '#D1D5DB'
                }}>Score</h3>
                <div style={{
                  backgroundColor: '#374151',
                  padding: '14px',
                  borderRadius: '8px',
                  textAlign: 'center'
                }}>
                  {scoresLoading ? (
                    <p style={{
                      fontFamily: 'Orbitron',
                      fontSize: '16px',
                      color: '#9CA3AF',
                      margin: 0
                    }}>Loading...</p>
                  ) : scoresError ? (
                    <p style={{
                      fontFamily: 'Orbitron',
                      fontSize: '16px',
                      color: '#EF4444',
                      margin: 0
                    }}>Error: {scoresError}</p>
                  ) : (
                    <p style={{
                      fontFamily: 'Orbitron',
                      fontSize: '40px',
                      fontWeight: 'bold',
                      color: '#F59E0B',
                      margin: 0
                    }}>{currentTeamScore.toLocaleString()}</p>
                  )}
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>

      {/* Right Vertical Text */}
      <div className="flex items-center justify-center w-[140px]">
        <div 
          className="text-[60px] font-bold uppercase tracking-widest text-[#FF6B35] neon-glow"
          style={{ 
            fontFamily: 'Orbitron',
            writingMode: 'vertical-rl',
            textOrientation: 'mixed'
          }}
        >
          ROBOTICS DOJO
        </div>
      </div>
    </div>
  );
}

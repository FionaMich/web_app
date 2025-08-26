'use client';

import { useState } from 'react';

export default function BarrierControl() {
  const [activeBarrier, setActiveBarrier] = useState<'deactivate' | 'pathA' | 'pathB'>('pathA');

  const handleBarrierSelect = (barrier: 'deactivate' | 'pathA' | 'pathB') => {
    setActiveBarrier(barrier);
  };

  return (
    <section 
      className="bg-[#2A2E34] px-[8px] py-[4px] rounded-lg mt-[100px]"
      style={{
        width: '800px',
        height: '480px',
        position: 'absolute',
        left: '100px',
        top: '500px'
      }}
    >
      <h2 
        className="mb-8"
        style={{
          color: '#F3F4F6',
          fontFamily: 'Orbitron',
          fontSize: '36px',
          fontStyle: 'normal',
          fontWeight: 700,
          lineHeight: '40px'
        }}
      >
        Barrier Control
        <div 
          className="w-full mt-[10px]"
          style={{
            borderBottom: '2px solid #FF6B35'
          }}
        ></div>
      </h2>
      <p className="text-[#F3F4F6] mb-8 text-lg">
        Remotely operate the gamefield barrier state. Select one of the three states below.
      </p>
      <div className="grid grid-cols-3 gap-6 text-center">
        {/* Deactivate Barrier */}
        <div 
          className="flex flex-col rounded-lg"
          style={{
            height: '250px',
            width: '200px',
            borderRadius: '8px',
            border: '2px solid rgba(0, 0, 0, 0.00)',
            background: '#374151',
            padding: '20px'
          }}
        >
          <div className="flex-1 flex items-center justify-center mb-4">
            <img
              alt="Deactivated Barrier Illustration"
              className="w-3/4 h-auto max-h-32 object-contain rounded-md"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDHgkbfG017v2FmPsKCXxRSW8wcjAyR3S5QVr1E5I65sjnhh9p7ceFcme3_i3r2cZjYIPzezvy1wynkH-ErUwYEaPykCZeQta8z_3oyU4tvtYJGHLGKcK65UBMymKz7Q73tmaZEo6I83GNOUOzY7fspbBPmHyB5SD2tClAx_zBk-Y5EzZ3WpWylkyGvk5iauzmrWrGd-9QwABmRywGr6yNfjIjBuOkNyqs4yHwajraQA40EjTMV6zMtZcK4KAiDBzMI2G44-hhVFT4"
            />
          </div>
          <button 
            className={`w-full rounded-lg font-bold text-sm uppercase tracking-wider text-white flex items-center justify-center transition-all duration-200 ${activeBarrier === 'deactivate' ? 'ring-2 ring-orange-500' : 'hover:ring-2 hover:ring-orange-300'}`}
            onClick={() => handleBarrierSelect('deactivate')}
            style={{
              borderRadius: '8px',
              height: '40px',
              background: '#FCA311',
              boxShadow: '0 4px 6px -4px rgba(0, 0, 0, 0.10), 0 10px 15px -3px rgba(0, 0, 0, 0.10), 0 0 0 0 rgba(0, 0, 0, 0.00), 0 0 0 0 rgba(0, 0, 0, 0.00)'
            }}
          >
            <img 
              src="/barrier.png"
              alt="Barrier icon"
              style={{
                width: '20px',
                height: '20px',
                marginRight: '8px',
                filter: 'brightness(0) invert(1)'
              }}
            />
            DEACTIVATE BARRIER
          </button>
        </div>

        {/* Path A */}
        <div 
          className="flex flex-col rounded-lg"
          style={{
            height: '250px',
            width: '200px',
            borderRadius: '8px',
            border: '2px solid rgba(0, 0, 0, 0.00)',
            background: '#374151',
            padding: '20px'
          }}
        >
          <div className="flex-1 flex items-center justify-center mb-4">
            <img
              alt="Barrier Path A Illustration"
              className="w-3/4 h-auto max-h-32 object-contain rounded-md"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBrNlSZ5oFiFgVa4zoRuNAjMWNbmVxW4313csX8bQngL81v8vVqerHSTW9LdyUtmdTA4La4w1CcSzYEW1sWzG4FMBpJNoO6Swb9DFuJqTKrTnGo396WnR1rffIXGt7Fu7TAc8XIxjLxIxA3-6Qtt9CzU7LBZcMHD_MrujoKxt5RG6GU5TMnqtKByA7lRti7V_mGMd1Dc6H6iRoXkx2eSLJWP_Kc34xV1hNAyYE-ijpJP3NzMmHxCL7SRi2jJ5RePHDM9Sx5gKRcF_c"
            />
          </div>
          <button 
            className={`w-full rounded-lg font-bold text-sm uppercase tracking-wider text-white flex items-center justify-center transition-all duration-200 ${activeBarrier === 'pathA' ? 'ring-2 ring-cyan-400' : 'hover:ring-2 hover:ring-cyan-300'}`}
            onClick={() => handleBarrierSelect('pathA')}
            style={{
              borderRadius: '8px',
              height: '40px',
              background: '#FCA311',
              boxShadow: '0 4px 6px -4px rgba(0, 0, 0, 0.10), 0 10px 15px -3px rgba(0, 0, 0, 0.10), 0 0 0 0 rgba(0, 0, 0, 0.00), 0 0 0 0 rgba(0, 0, 0, 0.00)'
            }}
          >
            <img 
              src="/barrier.png"
              alt="Barrier icon"
              style={{
                width: '20px',
                height: '20px',
                marginRight: '8px',
                filter: 'brightness(0) invert(1)'
              }}
            />
            CLOSE PATH A
          </button>
        </div>

        {/* Path B */}
        <div 
          className="flex flex-col rounded-lg"
          style={{
            height: '250px',
            width: '200px',
            borderRadius: '8px',
            border: '2px solid rgba(0, 0, 0, 0.00)',
            background: '#374151',
            padding: '20px'
          }}
        >
          <div className="flex-1 flex items-center justify-center mb-4">
            <img
              alt="Barrier Path B Illustration"
              className="w-3/4 h-auto max-h-32 object-contain rounded-md"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDHiXW2p9CQMp2iRc7qW9OtoVpseZgn8UC1vkdXFflT1d5GHNQl3DnZPL35_fV_gf3i99Kjv4WUnZGWNWhCaqM-ZjR_eyWsZwtWXwxqrc6wNyHWW1fCwncRyHt4vo4CSnMAadMeC1S1ACtVxCW7Jt7CLjmumaEW_PWhRm-jnbiyddTDfIToCtRL2ZgRIfPGubZJMElVPSCIPjV8f17EtS07E-66xybxUOWulbixz-7gUytEbHIO7VEPHlvldN-xTvH5INKmvNsJxEQ"
            />
          </div>
          <button 
            className={`w-full rounded-lg font-bold text-sm uppercase tracking-wider text-white flex items-center justify-center transition-all duration-200 ${activeBarrier === 'pathB' ? 'ring-2 ring-green-400' : 'hover:ring-2 hover:ring-green-300'}`}
            onClick={() => handleBarrierSelect('pathB')}
            style={{
              borderRadius: '8px',
              height: '40px',
              background: '#FCA311',
              boxShadow: '0 4px 6px -4px rgba(0, 0, 0, 0.10), 0 10px 15px -3px rgba(0, 0, 0, 0.10), 0 0 0 0 rgba(0, 0, 0, 0.00), 0 0 0 0 rgba(0, 0, 0, 0.00)'
            }}
          >
            <img 
              src="/barrier.png"
              alt="Barrier icon"
              style={{
                width: '20px',
                height: '20px',
                marginRight: '8px',
                filter: 'brightness(0) invert(1)'
              }}
            />
            CLOSE PATH B
          </button>
        </div>
      </div>
    </section>
  );
}

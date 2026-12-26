'use client'
import { useSite } from '../../lib/SiteContext'
import { useState } from 'react'
import { ArrowLeft } from 'lucide-react'
import Navbar from '../../components/Navbar'
import Breadcrumb from "../../components/Breadcrumb";

export default function SurfaceRepair() {
  const { lang, setShowContact } = useSite();
  const t = (zh, en) => lang === 'zh' ? zh : en
  return (
    <>
      
    <div className="min-h-screen bg-white">
      <Navbar />
      <Breadcrumb items={[{label:"电脑维修",labelEn:"Computer Repair",href:"/computer-repair"},{label:"Surface 维修",labelEn:"Surface Repair"}]} />
      <section className="bg-gradient-to-br from-gray-700 via-gray-600 to-gray-500 text-white">
        
                  <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14">
          <h1 className="text-3xl sm:text-5xl font-bold mb-3">{t('Surface 维修', 'Surface Repair')}</h1>
          <p className="text-green-100 text-lg mb-4">{t('Surface 全系列专业维修 | 威海', 'Surface All Series | Weihai')}</p>
          <p className="text-green-100 max-w-2xl">{t('Surface屏幕碎了、电池鼓包、键盘失灵、不开机、触屏没反应？Surface Pro/Go/Laptop都能修。2007年至今奋斗在维修一线。', 'Surface cracked screen, swollen battery, keyboard failure, no power, touch not responding? Surface Pro/Go/Laptop all repairable. On the job since 2007.')}</p>
          <div className="flex gap-3 mt-6">
            <button onClick={() => setShowContact(true)} className="bg-white text-gray-600 font-semibold px-5 py-2.5 rounded-xl hover:bg-gray-50 shadow-lg">
                {t('📱 立即咨询', '📱 Contact Now')}
              </button>
          </div>
        </div>
      </section>
      <section className="py-14">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">{t('常见维修', 'Common Repairs')}</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[{id:'screen-replacement', title:'屏幕更换', titleEn:'Screen Replacement', desc:'Surface屏幕碎裂漏液。原装品质更换。',descEn:"Surface cracked screen/leaking. OEM-quality replacement."},
              {id:'battery-replacement', title:'电池更换', titleEn:'Battery Replacement', desc:'电池鼓包(通病)，尽快更换。',descEn:"Swollen battery (common issue); replace ASAP."},
              {id:'keyboard-repair', title:'键盘盖维修', titleEn:'Type Cover Repair', desc:'键盘盖不灵、触摸板失灵。',descEn:"Keyboard cover unresponsive, touchpad not working."},
              {id:'cleaning', title:'清灰换硅脂', titleEn:'Cleaning & Cooling', desc:'深度清灰散热。',descEn:"Deep cleaning and cooling."},
              {id:'os-upgrade', title:'系统重装/升级', titleEn:'OS/Upgrade', desc:'Windows重装、数据备份。',descEn:"Windows reinstall, data backup."},
              {id:'other-issues', title:'其他故障', titleEn:'Other Issues', desc:'其他问题免费检测。',descEn:"Free diagnosis for other issues."}].map((s,i) => (
              <a key={i} href={`/surface-repair/${s.id}`} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 hover:shadow-md hover:-translate-y-0.5 transition-all block">
                <h3 className="font-bold text-gray-900 mb-1">{lang==='zh'?s.title:s.titleEn}</h3>
                <p className="text-sm text-gray-500">{lang==='zh'?s.desc:(s.descEn||s.desc)}</p>
              </a>
            ))}
          </div>
          <div className="mt-8 text-center">
            <button onClick={() => setShowContact(true)} className="bg-blue-600 text-white font-semibold px-8 py-3 rounded-xl hover:bg-blue-700 shadow-md">{t('📱 联系维修', '📱 Contact for Repair')}</button>
          </div>
        </div>
      </section>
    </div>
    </>
  )
}

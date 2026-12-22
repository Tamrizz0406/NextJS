import Image from "next/image"
import back from "../../public/vv.png"

const Team = () => {
  return (
    <div className='min-h-screen'>

      <section className='relative h-[480px] overflow-hidden'>
        <Image className='object-cover' src={back} alt='Команда' fill priority />
        <div className='absolute inset-0 bg-gradient-to-t from-[#0B120E] via-[#0B120E]/30 to-transparent' />

        <div className='relative z-10 max-w-[1200px] mx-auto h-full flex flex-col justify-end pb-10'>
          <p className='text-[#C6FF2E] text-xs font-bold tracking-widest uppercase mb-2'>Основной состав</p>
          <h2 className='text-7xl font-black italic uppercase'>Наша команда</h2>
        </div>
      </section>

      <section className='max-w-[1200px] mx-auto py-20'>
        <h2 className='text-4xl font-black italic uppercase mb-10'>Игроки</h2>

        <div className='grid grid-cols-4 gap-6'>

          <div className='bg-[#111A15] border border-white/10 rounded-2xl p-7'>
            <p className='text-6xl font-black italic text-[#C6FF2E]'>1</p>
            <h3 className='text-lg font-bold mt-4'>Фаррух Саидов</h3>
            <p className='text-[#96A69C] text-sm mt-2'>Вратарь</p>
          </div>

          <div className='bg-[#111A15] border border-white/10 rounded-2xl p-7'>
            <p className='text-6xl font-black italic text-[#C6FF2E]'>4</p>
            <h3 className='text-lg font-bold mt-4'>Далер Раҳимов</h3>
            <p className='text-[#96A69C] text-sm mt-2'>Защитник</p>
          </div>

          <div className='bg-[#111A15] border border-white/10 rounded-2xl p-7'>
            <p className='text-6xl font-black italic text-[#C6FF2E]'>5</p>
            <h3 className='text-lg font-bold mt-4'>Тимур Азизов</h3>
            <p className='text-[#96A69C] text-sm mt-2'>Защитник</p>
          </div>

          <div className='bg-[#111A15] border border-white/10 rounded-2xl p-7'>
            <p className='text-6xl font-black italic text-[#C6FF2E]'>8</p>
            <h3 className='text-lg font-bold mt-4'>Бехруз Каримов</h3>
            <p className='text-[#96A69C] text-sm mt-2'>Полузащитник</p>
          </div>

          <div className='bg-[#111A15] border border-white/10 rounded-2xl p-7'>
            <p className='text-6xl font-black italic text-[#C6FF2E]'>10</p>
            <h3 className='text-lg font-bold mt-4'>Сиёвуш Назаров</h3>
            <p className='text-[#96A69C] text-sm mt-2'>Полузащитник · капитан</p>
          </div>

          <div className='bg-[#111A15] border border-white/10 rounded-2xl p-7'>
            <p className='text-6xl font-black italic text-[#C6FF2E]'>14</p>
            <h3 className='text-lg font-bold mt-4'>Амир Юсупов</h3>
            <p className='text-[#96A69C] text-sm mt-2'>Полузащитник</p>
          </div>

          <div className='bg-[#111A15] border border-white/10 rounded-2xl p-7'>
            <p className='text-6xl font-black italic text-[#C6FF2E]'>9</p>
            <h3 className='text-lg font-bold mt-4'>Рустам Холов</h3>
            <p className='text-[#96A69C] text-sm mt-2'>Нападающий</p>
          </div>

          <div className='bg-[#111A15] border border-white/10 rounded-2xl p-7'>
            <p className='text-6xl font-black italic text-[#C6FF2E]'>11</p>
            <h3 className='text-lg font-bold mt-4'>Ислом Шарипов</h3>
            <p className='text-[#96A69C] text-sm mt-2'>Нападающий</p>
          </div>

        </div>
      </section>

      <footer className='bg-[#101A14]'>
        <div className='max-w-[1200px] mx-auto flex justify-between items-center py-8'>
          <p className='font-black italic'>VERSHINA FC</p>
          <p className='text-[#96A69C] text-xs'>Душанбе · Стадион «Вершина» · 2026</p>
        </div>
      </footer>

    </div>
  )
}

export default Team
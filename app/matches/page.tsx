import Image from "next/image"
import back from "../../public/view.png"

const Matches = () => {
  return (
    <div className='bg-[#0B120E] text-white min-h-screen'>

  
      <section className='relative h-[320px] overflow-hidden'>
        <Image className='object-cover' src={back} alt='Стадион' fill priority />
        <div className='absolute inset-0 bg-gradient-to-t from-[#0B120E] via-[#0B120E]/30 to-transparent' />

        <div className='relative z-10 max-w-[1200px] mx-auto h-full flex flex-col justify-end pb-10'>
          <p className='text-[#C6FF2E] text-xs font-bold tracking-widest uppercase mb-2'>Сезон 2026/27</p>
          <h2 className='text-6xl font-black italic uppercase'>Матчи и таблица</h2>
        </div>
      </section>

      <section className='max-w-[1200px] mx-auto pt-20'>
        <h2 className='text-3xl font-black italic uppercase mb-6'>Ближайшие игры</h2>

        <div className='flex flex-col gap-3'>

          <div className='bg-[#111A15] rounded-xl px-6 py-5 grid grid-cols-[200px_1fr_120px] items-center'>
            <p className='text-[#96A69C] text-sm'>28 дек · 18:00</p>
            <p className='text-center text-lg font-bold'>Вершина — Барс</p>
            <button className='justify-self-end border border-white/30 px-6 py-2 rounded-full text-sm font-semibold'>Билет</button>
          </div>

          <div className='bg-[#111A15] rounded-xl px-6 py-5 grid grid-cols-[200px_1fr_120px] items-center'>
            <p className='text-[#96A69C] text-sm'>04 янв · 17:00</p>
            <p className='text-center text-lg font-bold'>Звезда — Вершина</p>
            <button className='justify-self-end border border-white/30 px-6 py-2 rounded-full text-sm font-semibold'>Билет</button>
          </div>

          <div className='bg-[#111A15] rounded-xl px-6 py-5 grid grid-cols-[200px_1fr_120px] items-center'>
            <p className='text-[#96A69C] text-sm'>11 янв · 18:00</p>
            <p className='text-center text-lg font-bold'>Вершина — Памир Юнайтед</p>
            <button className='justify-self-end border border-white/30 px-6 py-2 rounded-full text-sm font-semibold'>Билет</button>
          </div>

        </div>
      </section>

      <section className='max-w-[1200px] mx-auto pt-20 pb-24'>
        <h2 className='text-3xl font-black italic uppercase mb-6'>Таблица</h2>

        <div className='grid grid-cols-[60px_1fr_100px_100px] px-6 py-3 text-xs text-[#96A69C] font-semibold'>
          <p>#</p>
          <p>Клуб</p>
          <p>И</p>
          <p>О</p>
        </div>

        <div className='grid grid-cols-[60px_1fr_100px_100px] px-6 py-4 bg-white/5 rounded-lg items-center text-sm'>
          <p className='text-[#C6FF2E] font-bold'>1</p>
          <p className='font-bold'>Вершина</p>
          <p className='font-bold'>16</p>
          <p className='font-bold'>38</p>
        </div>

        <div className='grid grid-cols-[60px_1fr_100px_100px] px-6 py-4 items-center text-sm'>
          <p>2</p>
          <p>Барс</p>
          <p>16</p>
          <p>35</p>
        </div>

        <div className='grid grid-cols-[60px_1fr_100px_100px] px-6 py-4 items-center text-sm'>
          <p>3</p>
          <p>Звезда</p>
          <p>16</p>
          <p>31</p>
        </div>

        <div className='grid grid-cols-[60px_1fr_100px_100px] px-6 py-4 items-center text-sm'>
          <p>4</p>
          <p>Сокол</p>
          <p>16</p>
          <p>27</p>
        </div>

        <div className='grid grid-cols-[60px_1fr_100px_100px] px-6 py-4 items-center text-sm'>
          <p>5</p>
          <p>Памир Юнайтед</p>
          <p>16</p>
          <p>24</p>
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

export default Matches
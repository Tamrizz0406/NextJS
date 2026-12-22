import Image from "next/image"
import back from "../public/back.png"
import back1 from "../public/a2e4eb2d997e2c9239c76adb4269f4a7ce5cfb63.png"
import back2 from "../public/a869767d177999bb80bf2c8ad86efe88744969bd.png"
import back3 from "../public/e6610661c17c59bb555aa84c3c13da83c3aefc54.png"
import back4 from "../public/bf6b39b367c819636b661205323b5e4499e7f033.jpg"
import back5 from "../public/dc96044821629576b4735b6797dff24b24e79efd.jpg"
import back6 from "../public/3aeb3509efadb847f1c017098013d5c8ece466f8.jpg"

const Page = () => {
  return (
    <div className='min-h-screen'>

      <section className='relative h-[600px] overflow-hidden'>
        <Image className='object-cover' src={back} alt='VERSHINA FC' fill priority />
        <div className='absolute inset-0 bg-gradient-to-r from-[#0B120E] via-[#0B120E]/60 to-transparent' />

        <div className='relative z-10 max-w-[1200px] mx-auto h-full flex flex-col'>
          <div className='flex flex-col justify-center flex-1 pb-20'>
            <p className='text-[#C6FF2E] text-xs font-bold tracking-widest uppercase mb-4'>Футбольный клуб</p>
            <h2 className='text-7xl font-black italic uppercase leading-[1.05] max-w-[560px]'>Играем до конца</h2>
            <div className='flex gap-4 mt-8'>
              <button className='bg-[#C6FF2E] text-black px-6 py-3 rounded-full font-semibold'>Купить билет</button>
              <button className='border border-white/30 px-6 py-3 rounded-full font-semibold'>Наша команда</button>
            </div>
          </div>
        </div>
      </section>

      <section className='bg-[#C6FF2E] text-black'>
        <div className='max-w-[1200px] mx-auto flex justify-between items-center py-6'>
          <p className='text-xs font-bold uppercase'>Следующий матч</p>
          <p className='text-3xl font-black italic'>Вершина — Барс</p>
          <p className='text-sm font-semibold'>28 декабря · 18:00</p>
        </div>
      </section>

      <section className='max-w-[1200px] mx-auto py-20'>
        <h2 className='text-4xl font-black italic uppercase mb-10'>Новости</h2>
        <div className='grid grid-cols-3 gap-6'>

          <div className='bg-[#111A15] border border-white/10 rounded-2xl p-5'>
            <div className='relative h-[200px] rounded-xl overflow-hidden bg-[#1B2A21] mb-5'>
              <Image className='object-cover' src={back1} alt='Победа 3:1 над «Соколом»' fill />
            </div>
            <p className='text-[#C6FF2E] text-xs font-bold'>20 декабря</p>
            <h3 className='text-lg font-bold mt-2'>Победа 3:1 над «Соколом»</h3>
            <p className='text-[#96A69C] text-sm mt-2'>Дубль нападающего принёс три очка.</p>
          </div>

          <div className='bg-[#111A15] border border-white/10 rounded-2xl p-5'>
            <div className='relative h-[200px] rounded-xl overflow-hidden bg-[#1B2A21] mb-5'>
              <Image className='object-cover' src={back2} alt='Новый контракт капитана' fill />
            </div>
            <p className='text-[#C6FF2E] text-xs font-bold'>18 декабря</p>
            <h3 className='text-lg font-bold mt-2'>Новый контракт капитана</h3>
            <p className='text-[#96A69C] text-sm mt-2'>Капитан остаётся в клубе до 2029 года.</p>
          </div>

          <div className='bg-[#111A15] border border-white/10 rounded-2xl p-5'>
            <div className='relative h-[200px] rounded-xl overflow-hidden bg-[#1B2A21] mb-5'>
              <Image className='object-cover' src={back3} alt='Открыт набор в академию' fill />
            </div>
            <p className='text-[#C6FF2E] text-xs font-bold'>15 декабря</p>
            <h3 className='text-lg font-bold mt-2'>Открыт набор в академию</h3>
            <p className='text-[#96A69C] text-sm mt-2'>Ждём ребят от 8 до 16 лет.</p>
          </div>

        </div>
      </section>

      <section className='max-w-[1200px] mx-auto pb-20'>
        <p className='text-[#C6FF2E] text-xs font-bold tracking-widest uppercase'>Звёзды футбола</p>
        <h2 className='text-5xl font-black italic uppercase mt-2 mb-8'>Неймар</h2>

        <div className='grid grid-cols-[1fr_1fr_1.6fr] gap-5 h-[480px]'>
          <div className='relative rounded-2xl overflow-hidden bg-[#1B2A21]'>
            <Image className='object-cover' src={back4} alt='Неймар' fill />
          </div>
          <div className='relative rounded-2xl overflow-hidden bg-[#1B2A21]'>
            <Image className='object-cover' src={back5} alt='Неймар' fill />
          </div>
          <div className='relative rounded-2xl overflow-hidden bg-[#1B2A21]'>
            <Image className='object-cover' src={back6} alt='Неймар' fill />
          </div>
        </div>

        <p className='text-[#96A69C] text-xs mt-6'>
          Фото: Wikimedia Commons. 1 — Balkan Photos, CC BY-SA 2.0. 2 и 3 — Granada, CC BY-SA 4.0. Кадрированы.
        </p>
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

export default Page
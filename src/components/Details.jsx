import { DoorOpen, HammerIcon, LockIcon, MonitorIcon, StarIcon, TrophyIcon } from 'lucide-react'
import React from 'react'
import DetailsCard from './DetailsCard'

const Details = () => {
  return (
    <div className='bg-black text-white flex flex-col p-8 md:grid grid-cols-2 grid-rows-3'>
    <DetailsCard className=' col-start-1 col-end-2 row-start-1 row-end-2' title={`The Best Free PDF Converter`} icon={TrophyIcon} description={`No matter what types of files you need to convert, our online file converter is more than just a PDF file converter. It’s the go-to solution for all of your file conversion needs.`}></DetailsCard>
    <DetailsCard title={`Start a free trial`} icon={DoorOpen} description={`With a free trial of our online PDF converter, you can convert files to and from PDF for free, or sign up for one of our memberships for limitless access to our file converter’s full suite of tools. You also get unlimited file sizes as well as the ability to upload and convert several files to PDF at the same time.`}></DetailsCard>
    
    <DetailsCard title={`Encrypted files`} icon={LockIcon} description={`We care about the privacy of your data. 256-bit SSL Encryption of all your files means that your files, documents, and data are secure. We also won’t give or share any of your data with other parties.`}></DetailsCard>
    <DetailsCard title={`Automatic deletion of your files`} icon={StarIcon} description={`After you convert a document to PDF, you’ll be able to download and delete your files from our servers. If you happen to forget about deleting your files, they will be deleted from our server automatically after three hours to ensure your information is secure.`}></DetailsCard>
    
    <DetailsCard title={`The Best Free PDF Converter`} icon={MonitorIcon} description={`Our free file converter works on any OS, including Windows, Mac, and Linux. Because of this, you can convert files to PDF from any OS or device as long as you have an Internet connection.`}></DetailsCard>
    <DetailsCard title={`A suite of helpful file conversion tools`} icon={HammerIcon} description={`Our PDF file converter does more than convert files to PDF. From compression and rotation to merging two different PDFs and splitting one PDF into two, you can easily edit your PDF files with our suite of tools in the blink of an eye.`}></DetailsCard>
    </div>
  )
}

export default Details
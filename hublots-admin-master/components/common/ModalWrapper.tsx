import { Dialog, DialogContent } from '@/components/ui/dialog'
import { motion } from 'framer-motion'
import Image from 'next/image'

interface MultiStepFormModalProps {
  isOpen: boolean
  onClose: () => void
  component: JSX.Element
}

function ModalWrapper({ isOpen, onClose, component }: MultiStepFormModalProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className='sm:max-w-[900px] p-0'>
        <div className='flex h-[600px]'>
          <div className='w-1/2 bg-gray-200 hidden sm:block'>
            <Image
              width={100}
              height={100}
              src='/stepform.jpeg'
              alt='Service provider'
              className='w-full h-full object-cover'
            />
          </div>
          <motion.div
            className='w-full sm:w-1/2 p-6 overflow-y-auto'
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3 }}
          >
            {component}
          </motion.div>
        </div>
      </DialogContent>
    </Dialog>
  )
}

export default ModalWrapper

import React, { useEffect, useState } from 'react'
import * as Dialog from '@radix-ui/react-dialog'
import Image from 'next/image'
// import './styles.css'; // Add relevant styles

type ImagePreviewerProps = {
  file: File | null
}

const ImagePreviewer: React.FC<ImagePreviewerProps> = ({ file }) => {
  const [previewUrl, setPreviewUrl] = useState<string | null>(null)
  const [isToastOpen, setIsToastOpen] = useState(false)

  useEffect(() => {
    if (file) {
      setPreviewUrl(URL.createObjectURL(file))
    } else {
      setPreviewUrl(null)
    }
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl)
    }
  }, [file, previewUrl])

  if (!file) {
    return <div>No file selected</div>
  }

  return (
    <div className='image-previewer'>
      {previewUrl && (
        <Dialog.Root>
          <Dialog.Trigger asChild>
            <button className='view-button'>View Image</button>
          </Dialog.Trigger>
          <Dialog.Portal>
            <Dialog.Overlay className='dialog-overlay' />
            <Dialog.Content className='dialog-content'>
              <Image src={previewUrl} alt='Preview' className='preview-image' />
              <div className='dialog-actions'>
                <Dialog.Close asChild>
                  <button className='close-button'>Close</button>
                </Dialog.Close>
              </div>
            </Dialog.Content>
          </Dialog.Portal>
        </Dialog.Root>
      )}
    </div>
  )
}

export default ImagePreviewer

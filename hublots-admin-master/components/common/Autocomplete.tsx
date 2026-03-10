'use client'

import { Check, ChevronsUpDown } from 'lucide-react'

import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from '@/components/ui/command'
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover'
import { Place } from '@/types/place'
import { useEffect, useState } from 'react'
import { useDebounce } from '@/hooks/debounce'

interface AutocompleteProps {
  handleSelect: (place: Place) => void
}

export function Autocomplete({ handleSelect }: AutocompleteProps) {
  const [open, setOpen] = useState(false)
  const [value, setValue] = useState('')
  const [places, setPlaces] = useState<Place[]>([])
  const [searchValue, setSearchValue] = useState('')
  const keywords = useDebounce(searchValue, 2000)

  useEffect(() => {
    async function fetchPlaces() {
      const resp = await fetch(`/api/places?q=${keywords}`)
      const { places } = await resp.json()
      setPlaces(places)
    }
    fetchPlaces()
  }, [keywords])

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant='outline'
          role='combobox'
          aria-expanded={open}
          className='w-[300px] justify-between'
        >
          {value
            ? places.find((place) => place.value === value)?.value
            : 'Select places...'}
          <ChevronsUpDown className='ml-2 h-4 w-4 shrink-0 opacity-50' />
        </Button>
      </PopoverTrigger>
      <PopoverContent className='w-[200px] p-0'>
        <Command>
          <CommandInput
            placeholder='Search places...'
            className='h-9'
            onValueChange={(value) => {
              setSearchValue(value)
            }}
          />
          <CommandList>
            <CommandEmpty>No place found.</CommandEmpty>
            <CommandGroup>
              {places.map((place) => (
                <CommandItem
                  key={place.value}
                  value={place.value}
                  onSelect={(currentValue) => {
                    const selectedPlace = places.find(
                      (pl) => pl.value === currentValue
                    )
                    if (selectedPlace) {
                      handleSelect(selectedPlace)
                      setValue(currentValue === value ? '' : currentValue)
                      setOpen(false)
                    }
                  }}
                >
                  <Check
                    className={cn(
                      'mr-2 h-4 w-4',
                      value === place.value ? 'opacity-100' : 'opacity-0'
                    )}
                  />
                  {place.value}
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  )
}

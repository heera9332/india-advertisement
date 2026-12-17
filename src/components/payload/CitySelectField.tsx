'use client'

import React from 'react'
import { SelectInput, useField, useFormFields } from '@payloadcms/ui'
import type { OptionObject, TextFieldClientComponent } from 'payload'
import { getDistrictsForIndiaState } from '@/data/india-locations'

export const CitySelectField: TextFieldClientComponent = ({ field, path, readOnly }) => {
  const { value, setValue, showError, errorMessage } = useField<string>({ path })

  const statePath = path.includes('.') ? path.replace(/\.[^.]+$/, '.state') : 'state'
  const selectedState = useFormFields(([fields]) => {
    const stateField = fields[statePath]
    return typeof stateField?.value === 'string' ? stateField.value : ''
  })

  const districts = React.useMemo(() => {
    if (!selectedState) return []
    return getDistrictsForIndiaState(selectedState)
  }, [selectedState])

  // Clear or update district/city only when the user actively changes the state after mount
  const previousStateRef = React.useRef<string>(selectedState)
  React.useEffect(() => {
    if (previousStateRef.current === selectedState) return
    previousStateRef.current = selectedState

    if (!selectedState) {
      if (value) setValue('')
      return
    }

    const nextDistricts = getDistrictsForIndiaState(selectedState)
    if (value && !nextDistricts.includes(value)) {
      setValue(nextDistricts[0] ?? '')
    }
  }, [selectedState, value, setValue])

  const options = React.useMemo<OptionObject[]>(() => {
    const list = [...districts]
    if (value && !list.includes(value)) {
      list.unshift(value)
    }
    return list.map((district) => ({
      label: district,
      value: district,
    }))
  }, [districts, value])

  return (
    <SelectInput
      path={path}
      name={field.name}
      label={field.label ?? 'Town / City'}
      required={field.required}
      readOnly={readOnly || !selectedState}
      isClearable
      showError={showError}
      Error={errorMessage}
      placeholder={selectedState ? 'Select a district / city' : 'Select a state first'}
      options={options}
      value={value ?? ''}
      onChange={(selected) => {
        if (!selected) {
          setValue('')
          return
        }
        if (Array.isArray(selected)) {
          const first = selected[0]
          setValue(typeof first === 'object' && first !== null ? String(first.value) : String(first ?? ''))
          return
        }
        if (typeof selected === 'object' && 'value' in selected) {
          setValue(String(selected.value))
          return
        }
        setValue(String(selected))
      }}
    />
  )
}

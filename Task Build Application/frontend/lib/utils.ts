import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatRupiah(angka: string | number, prefix = "Rp. "): string {
  const numberString = angka.toString().replace(/[^,\d]/g, "")
  const split = numberString.split(",")
  const sisa = split[0].length % 3
  let rupiah = split[0].substr(0, sisa)
  const ribuan = split[0].substr(sisa).match(/\d{3}/gi)

  if (ribuan) {
    const separator = sisa ? "." : ""
    rupiah += separator + ribuan.join(".")
  }

  rupiah = split[1] !== undefined ? rupiah + "," + split[1] : rupiah
  return prefix ? prefix + rupiah : rupiah
}


export const normalizePlate = (s: string) => s.trim().toUpperCase().replace(/\s+/g, " ")
export const plateRegex = /^([A-Z]{1,2})\s?\d{1,4}\s?([A-Z]{0,3})$/

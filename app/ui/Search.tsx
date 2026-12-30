'use client'
// Использовать как клиентское приложение

import { useSearchParams, useRouter, usePathname } from "next/navigation"
import { useEffect, useState } from "react"

export default function Search() {

    const router = useRouter()
    const pathname = usePathname()
    const searchParams = useSearchParams()

    const [search, updateSearch] = useState('')

    const updateFilter = (value: string) => {
        const params = new URLSearchParams(searchParams)

        if (value) {
            params.set('search', value)
        } else {
            params.delete('search')
        }

        router.replace(`${pathname}?${params.toString()}`)
    }

    useEffect(() => {
        const params = new URLSearchParams(searchParams)
        const searchParam = params.get('search')
        if (searchParam) {
            updateSearch(searchParam)
        } else {
            updateSearch('')
        }

        console.log(1);
        

    }, [])

    return (
        <div className="search">
            <div className="search-wrapper">
                <input
                   onChange={(e) => updateSearch(e.target.value)}
                    className="search-wrapper_input" type="text"
                    value={search} />
            </div>
            <div className="search-btn">
                <button onClick={() => updateFilter(search)}></button>
            </div>
        </div>
    )

}
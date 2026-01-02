import { useState, useMemo, useEffect } from 'react';
import {
  useReactTable,
  getCoreRowModel,
  getPaginationRowModel,
  getFilteredRowModel,
  getSortedRowModel,
  flexRender,
} from '@tanstack/react-table';
import { RxArrowLeft, RxArrowRight } from "react-icons/rx";
import { RxDoubleArrowLeft, RxDoubleArrowRight } from "react-icons/rx";
import { LuArrowDownUp, LuArrowUp, LuArrowDown } from "react-icons/lu";
import { useGlobalContext } from '../../../app/globalcontext';
import SweetAlert2 from 'react-sweetalert2'
import Swal from 'sweetalert2';
import './table.css';

export default function Table ({data_table, especie}){
    const {theme} = useGlobalContext()
    const [data, setData] = useState(() => data_table ?? [])
    const [globalFilter, setGlobalFilter] = useState('')
    const [rowSelection, setRowSelection] = useState({})
    const [alertaDescalificacion, setAlertaDescalificacion] = useState(false)
    const [motivoDescalificacion, setMotivoDescalificacion] = useState('')
    const [swalProps, setSwalProps] = useState({
        show: false,
        title: '',
        showConfirmButton: false
    })

    const [rowsPerPage, setRowsPerPage] = useState(()=>{
        if(typeof window !== 'undefined'){
            const h = window.innerHeight
            if(h >= 1080) return 16
            if(h <= 900) return 7
            const ratio = (h - 900) / (1080 - 900)
            return Math.round(8 + ratio * (16 - 7))
        }
        return 7
    });

    const handleMotivoDescalificacion = (e) => {
        setMotivoDescalificacion(e.target.value)
    }

    const columns = useMemo(() => [
        {
        id: 'select',
        header: '',
        cell: ({ row }) => (
            <input
                type="checkbox"
                checked={row.getIsSelected()}
                onClick={(e) => e.stopPropagation()}
                onChange={() => setRowSelection(prev => {
                    // Toggle selection: if already selected, clear it; otherwise select this row only
                    if (prev && prev[row.id]) return {}
                    return { [row.id]: true }
                })}
            />
            ),
        },
        {
        accessorKey: 'numero_inscripcion',
        header: ({ column }) => {
            const sorted = column.getIsSorted();
            return (
                <button className="sort-btn" onClick={column.getToggleSortingHandler()}>
                    Numero de Inscripcion {sorted === 'desc' ? <LuArrowUp size={16}/> : sorted === 'asc' ? <LuArrowDown size={16}/> : <LuArrowDownUp size={16}/>}
                </button>
                );
            },
        },
        {
        accessorKey: 'expositor',
        header: ({ column }) => {
            const sorted = column.getIsSorted();
            return (
                <button className="sort-btn" onClick={column.getToggleSortingHandler()}>
                    Expositor {sorted === 'desc' ? <LuArrowDown size={16}/> : sorted === 'asc' ? <LuArrowUp size={16}/> : <LuArrowDownUp size={16}/>}
                </button>
                );
            },
        },
        {
        accessorKey: 'criador',
        header: ({ column }) => {
            const sorted = column.getIsSorted();
            return (
                <button className="sort-btn" onClick={column.getToggleSortingHandler()}>
                    Criador {sorted === 'desc' ? <LuArrowUp size={16}/> : sorted === 'asc' ? <LuArrowDown size={16}/> : <LuArrowDownUp size={16}/>}
                </button>
                );
            },
        },
        {
        accessorKey: 'categoria',
        header: ({ column }) => {
            const sorted = column.getIsSorted();
            return (
                <button className="sort-btn" onClick={column.getToggleSortingHandler()}>
                    Categoria {sorted === 'desc' ? <LuArrowDown size={16}/> : sorted === 'asc' ? <LuArrowUp size={16}/> : <LuArrowDownUp size={16}/>}
                </button>
                );
            },
        },
        {
        accessorKey: 'sexo',
        header: ({ column }) => {
            const sorted = column.getIsSorted();
            return (
                <button className="sort-btn" onClick={column.getToggleSortingHandler()}>
                    Sexo {sorted === 'desc' ? <LuArrowUp size={16}/> : sorted === 'asc' ? <LuArrowDown size={16}/> : <LuArrowDownUp size={16}/>}
                </button>
                );
            },
        },
        {
        accessorKey: 'raza',
        header: ({ column }) => {
            const sorted = column.getIsSorted();
            return (
                <button className="sort-btn" onClick={column.getToggleSortingHandler()}>
                    Raza {sorted === 'desc' ? <LuArrowUp size={16}/> : sorted === 'asc' ? <LuArrowDown size={16}/> : <LuArrowDownUp size={16}/>}
                </button>
                );
            },
        },
        {
        accessorKey: 'arete',
        header: ({ column }) => {
            const sorted = column.getIsSorted();
            return (
                <button className="sort-btn" onClick={column.getToggleSortingHandler()}>
                    Arete {sorted === 'desc' ? <LuArrowUp size={16}/> : sorted === 'asc' ? <LuArrowDown size={16}/> : <LuArrowDownUp size={16}/>}
                </button>
                );
            },
        },
        {
        accessorKey: 'tatuaje',
        header: ({ column }) => {
            const sorted = column.getIsSorted();
            return (
                <button className="sort-btn" onClick={column.getToggleSortingHandler()}>
                    Tatuaje {sorted === 'desc' ? <LuArrowUp size={16}/> : sorted === 'asc' ? <LuArrowDown size={16}/> : <LuArrowDownUp size={16}/>}
                </button>
                );
            },
        },
    ], []);

    const table = useReactTable({
        data,
        columns,
        state: {
        globalFilter,
        rowSelection,
        },
        initialState: {
        pagination: { pageSize: rowsPerPage },
        },
        onGlobalFilterChange: setGlobalFilter,
        onRowSelectionChange: setRowSelection,
        getCoreRowModel: getCoreRowModel(),
        getPaginationRowModel: getPaginationRowModel(),
        getFilteredRowModel: getFilteredRowModel(),
        getSortedRowModel: getSortedRowModel(),
    });

    const deleteAnimal = async () =>{
        setAlertaDescalificacion(false)
        setSwalProps({ show: false, title: '', showConfirmButton: false })
        const payloadAnimal = {
            expositor: data_table[Object.keys(rowSelection)[0]].expositor,
            criador: data_table[Object.keys(rowSelection)[0]].criador,
            numero_inscripcion: data_table[Object.keys(rowSelection)[0]].numero_inscripcion,
            especie: especie,
            sexo: data_table[Object.keys(rowSelection)[0]].sexo,
            tatuaje: data_table[Object.keys(rowSelection)[0]].tatuaje,
            raza: data_table[Object.keys(rowSelection)[0]].raza,
            arete: data_table[Object.keys(rowSelection)[0]].arete,
            motivo_descalificacion: motivoDescalificacion,
        }
        const numeroInscripcion = data_table[Object.keys(rowSelection)[0]].numero_inscripcion
        const resultDelete = await window.api.deleteAnimal(numeroInscripcion)
        const resultDescalificacion = await window.api.registrarAnimalDescalificado(payloadAnimal)

        if(resultDelete.success && resultDescalificacion.success){
            Swal.fire({
                icon: 'success',
                title: 'Animal descalificado correctamente',
                showConfirmButton: false,
                timer: 1500
            }).then(()=>{
                setData(prev => prev.filter(item => item.numero_inscripcion !== numeroInscripcion))
                setRowSelection({})
                setMotivoDescalificacion('')
                const pageCount = table.getPageCount()
                if (table.getState().pagination.pageIndex >= pageCount && pageCount > 0) {
                    table.setPageIndex(Math.max(0, pageCount - 1))
                }
            })

        } else if (!resultDelete.success || !resultDescalificacion.success){
            Swal.fire({
                icon: 'error',
                title: 'Error al descalificar animal',
                text: !resultDelete.success ? resultDelete.error : resultDescalificacion.error,
            })
        }
    }

    const handleClick = () => {
        setAlertaDescalificacion(true)
        setSwalProps({ show: true, title: '', showConfirmButton: false })
    }

    const onConfirm = () => {
        setAlertaDescalificacion(false)
        setSwalProps({ show: false, title: '', showConfirmButton: false })
    }

    const closeAlert = () => {
        setAlertaDescalificacion(false)
        setSwalProps({ show: false, title: '', showConfirmButton: false })
    }

    useEffect(() => {
        if(table && typeof table.setPageSize === 'function'){
            table.setPageSize(rowsPerPage)
        }
    },[rowsPerPage, table])

    // Update internal data when the prop changes
    useEffect(() => {
        setData(data_table ?? [])
    },[data_table])

    useEffect(() => {
        function handleResize() {
            const h = window.innerHeight
            if(h >= 1080) return setRowsPerPage(16)
            if(h <= 900) return setRowsPerPage(9)
            const ratio = (h - 900) / (1080 - 900)
            setRowsPerPage(Math.round(8 + ratio * (16 - 9)))
        }
        window.addEventListener('resize', handleResize)
        return () => window.removeEventListener('resize', handleResize)
    }, [])

    return (
        <div className={`table-container ${theme === 'light' ? 'table-container-light' : 'table-container-dark'}`}>
        {/* 1. Buscador y Filtros Superiores */}
        <div className="toolbar">
            <input
            value={globalFilter ?? ''}
            onChange={e => setGlobalFilter(e.target.value)}
            placeholder="Buscar animal..."
            className={`search-input ${theme === 'light' ? 'search-input-light' : 'search-input-dark'}`}
            />
            <button className={`delete-btn ${theme === 'light' ? 'delete-btn-light' : 'delete-btn-dark'}`} onClick={handleClick}>Descalificar</button>
            {/* Aquí podrías agregar botones para filtros adicionales */}
        </div>

        {/* 2. La Tabla */}
        <div className={`table-wrapper ${theme === 'light' ? 'table-wrapper-light' : 'table-wrapper-dark'}`}>
            <table>
            <thead className={`${theme === 'light' ? 'thead-color' : 'thead-color-dark'}`}>
                {table.getHeaderGroups().map(headerGroup => (
                <tr key={headerGroup.id}>
                    {headerGroup.headers.map(header => (
                    <th key={header.id} className={`${theme === 'light' ? 'th-light' : 'th-dark'}`}>
                        {flexRender(header.column.columnDef.header, header.getContext())}
                    </th>
                    ))}
                </tr>
                ))}
            </thead>
            <tbody>
                {table.getRowModel().rows.map(row => (
                <tr
                    key={row.id}
                    className={`${row.getIsSelected() ? 'selected' : ''} ${theme === 'light' ? 'tr-color' : 'tr-color-dark'}`}
                    onClick={() => setRowSelection(prev => {
                        if (prev && prev[row.id]) return {}
                        return { [row.id]: true }
                    })}
                >
                    {row.getVisibleCells().map(cell => (
                    <td key={cell.id} className='table-text'>
                        {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </td>
                    ))}
                </tr>
                ))}
            </tbody>
            </table>
        </div>

        {/* 3. Paginación y Contador de selección */}
        <div className="pagination">
            <div className="selection-info">
            <p className={`${theme === 'light' ? 'selected-text' : 'selected-text-dark'}`}>{Object.keys(rowSelection).length} de {table.getPrePaginationRowModel().rows.length} fila(s) seleccionadas.</p>
            </div>
            <div className="pagination-controls">
            <span className={`${theme === 'light' ? 'page-info' : 'page-info-dark'}`}>
                Pagina {table.getState().pagination.pageIndex + 1} de {table.getPageCount()}
            </span>
            <div className={`buttons ${theme === 'light' ? 'buttons-light' : 'buttons-dark'}`}>
                <button onClick={() => table.setPageIndex(0)} disabled={!table.getCanPreviousPage()}><RxDoubleArrowLeft size={16}/></button>
                <button onClick={() => table.previousPage()} disabled={!table.getCanPreviousPage()}><RxArrowLeft size={16}/></button>
                <button onClick={() => table.nextPage()} disabled={!table.getCanNextPage()}><RxArrowRight size={16}/></button>
                <button onClick={() => table.setPageIndex(table.getPageCount() - 1)} disabled={!table.getCanNextPage()}><RxDoubleArrowRight size={16}/></button>
            </div>
            </div>
        </div>
        {alertaDescalificacion && data_table[Object.keys(rowSelection)[0]] === undefined ?
            <SweetAlert2 {...swalProps} onConfirm={onConfirm} didClose={closeAlert}> 
                <div>
                    <h2 className='descalifation-title'>Proceso de Descalificación</h2>
                    <p className='descalifation-text'>Debe seleccionar un animal para descalificar</p>
                </div>
            </SweetAlert2> 
            : 
            <SweetAlert2 {...swalProps} onConfirm={onConfirm} didClose={closeAlert}>
                <div>
                    <h2 className='descalifation-title'>Proceso de Descalificación</h2>
                    <p className='descalifation-text'>Indique el motivo por el cual se descalificara al animal</p>
                    <textarea className='descalifation-textarea' value={motivoDescalificacion} onChange={handleMotivoDescalificacion} placeholder='Motivo de descalificación...'></textarea>
                    <div className='descalifation-buttons'>
                        <button className='descalifation-cancel-btn' onClick={closeAlert}>Cancelar</button>
                        <button className='descalifation-confirm-btn' onClick={deleteAnimal}>Descalificar</button>
                    </div>
                </div> 
            </SweetAlert2>
        }
    </div>);
};
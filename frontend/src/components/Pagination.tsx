
type Props = {
    page: number;
    pages: number;
    onChangePage: (page: number) => void;
}
export default function Pagination({ page, pages, onChangePage }: Props) {
    const pageNumber = [];
    for (let i = 1; i < pages; i++) {
        pageNumber.push(i)
    }
    return (
        <div className="flex justify-center">
            <ul className="flex border border-slate-300">
                {pageNumber.map((number) => (
                    <li className={`px-2 py-1 ${page === number ? "bg-gray-200" : ""}`}>
                        <button onClick={() => onChangePage(number)}>
                        {number}
                        </button>
                    </li>
                ))}
        </ul>
        </div >
    )
}
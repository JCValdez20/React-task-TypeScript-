

export const StudentSearch = ({ searchQuery, setSearchQuery }: any) => (
  <div className="relative w-full xl:w-80">
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={1.5}
      stroke="currentColor"
      className="w-5 h-5 absolute left-4 top-3.5 text-gray-400"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"
      />
    </svg>
    <input
      type="text"
      placeholder="Search by name or course..."
      className="bg-white border border-gray-200 pl-12 p-3.5 rounded-xl w-full focus:ring-2 focus:ring-black focus:border-black outline-none transition-all shadow-sm text-gray-900"
      value={searchQuery}
      onChange={(e) => setSearchQuery(e.target.value)}
    />
  </div>
);

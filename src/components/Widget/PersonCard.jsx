function PersonCard({
    nom,
    presentation,
    email,
    github,
}) {
    return (
        <div className="bg-white rounded-xl shadow-lg p-6 mx-auto hover:shadow-xl transition ">
            <h2 className="text-2xl font-bold rounded-xxl p-1 text-blue-500 animate-pulse animate-ease-in">
                {nom}
            </h2>

            <p className="text-gray-600 mt-3 h-30 overflow-hidden">
                {presentation}
            </p>

            <div className="flex gap-3 mt-6">
                <a
                    href={`mailto:${email}`}
                    className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700"
                >
                    Contact
                </a>

                <a
                    href={github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-gray-900 text-white px-4 py-2 rounded-lg hover:bg-black"
                >
                    GitHub
                </a>
            </div>
        </div>
    );
}

export default PersonCard
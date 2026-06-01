export default function AboutMePage() {
    return (
        <section className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
            <div className="max-w-3xl bg-white shadow-lg rounded-2xl p-8 text-center">

                {/* Avatar sin imagen */}
                <div className="flex justify-center mb-4">
                    <div className="w-32 h-32 rounded-full bg-blue-500 flex items-center justify-center text-white text-4xl font-bold">
                        DT
                    </div>
                </div>

                {/* Nombre */}
                <h1 className="text-2xl font-bold text-gray-800">
                    Daniel Trujillo
                </h1>

                {/* Profesión */}
                <p className="text-gray-500 font-medium mt-1">
                    Estudiante de Ingeniería de Sistemas
                </p>

                {/* Descripción */}
                <p className="text-gray-600 mt-4">
                    Desarrollador en formación apasionado por el desarrollo web,
                    creando aplicaciones modernas con React, Spring Boot y bases de datos.
                </p>

                {/* Info extra */}
                <div className="mt-4 text-gray-600 text-sm space-y-1">
                    <p>📍 Pasto, Colombia</p>
                    <p>💻 Tecnologías: React, Spring Boot, PostgreSQL</p>
                    <p>🚀 Proyecto: MiniPOS con JWT y menú dinámico</p>
                </div>

                {/* Botones */}
                <div className="mt-6 flex justify-center gap-4">
                    <button className="bg-black text-white px-4 py-2 rounded-lg hover:bg-gray-600 transition">
                        Contacto
                    </button>
                    <button className="border border-black text-black px-4 py-2 rounded-lg hover:bg-gray-100 transition">
                        Ver proyectos
                    </button>
                </div>

            </div>
        </section>
    );
}
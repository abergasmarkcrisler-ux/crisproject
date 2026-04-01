const projectslist = [
  {
    id: 1,
    title: "System Project",
    description: "A functional system designed to manage and organize data efficiently, providing users with a smooth and reliable experience."
  },
  {
    id: 2,
    title: "Website Design",
    description: "A visually appealing and user-friendly website layout focused on clean design, easy navigation, and responsiveness."
  }
];

export default function myProjects() {
  return (
    <div className="p-5 justify-center text-center">
        <h1 className="text-4xl font-bold mb-6">My Projects</h1>
    <div className="flex gap-5 p-5 text-center w-200">
      {projectslist.map((Projects) => (
        <div key={Projects.id} className="border-2 rounded-lg shadow-md p-6 mb-4 w-full max-w-md">
          <h2 className="text-2xl font-semibold mb-2">{Projects.title}</h2>
          <p>{Projects.description}</p>
        </div>
      ))}
    </div>
    </div>
  );
}

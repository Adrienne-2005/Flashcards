// All of arrays storage are temporary for boilderlate purposes
// Planing to create a pemanent storage soon :)

const collapse = [
    {
        id: '1',
        collapseTitle: 'It is the computer software designed to help users perform specific tasks',
        collapseContent: 'Application software'
    },
    {
        id: '2',
        collapseTitle: 'It is the computer software designed to help users perform specific tasks',
        collapseContent: 'Application software'
    },
    {
        id: '3',
        collapseTitle: 'It is the computer software designed to help users perform specific tasks',
        collapseContent: 'Application software'
    },
]

export default function CollapseCard() {
    return (
        <section className="">
            {collapse.map(function(collapse) {
                return (
                    <div key={collapse.id} className="collapse collapse-arrow bg-base-100 border border-base-300 my-4">
                        <input type="checkbox" />
                        <div className="collapse-title font-medium">{collapse.collapseTitle}</div>
                        <div className="collapse-content">{collapse.collapseContent}</div>
                    </div>
                )
            })}
        </section>
    )
}
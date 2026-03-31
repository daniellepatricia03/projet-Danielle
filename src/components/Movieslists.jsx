import styles from './Movieslists.module.css'
function Movieslists ({ Name, year}) {


return (
    <div className={styles.boss}>
    <>
    <h2 id:pos>name: {Name}, year: {year}</h2>
    
    </>
    </div>
);


}
export default Movieslists

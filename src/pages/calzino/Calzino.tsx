import Button from "@mui/material/Button";
import Grid from "@mui/material/Grid";
import ArrowBackIosIcon from '@mui/icons-material/ArrowBackIos';
import { useNavigate } from 'react-router-dom';
import img01 from '../../assets/img/books/calzino/01.jpg';
import img02 from '../../assets/img/books/calzino/02.jpg';
import img03 from '../../assets/img/books/calzino/03.jpg';
import img04 from '../../assets/img/books/calzino/04.jpg';

function Calzino() {
    const navigation = useNavigate();
  return (
    <Grid
      container
      style={{
        display: 'flex',
        alignContent: 'center',
        alignItems: 'center',
        flexDirection: 'column',
      }}
    >
      <Grid>
        <img className="book-image" src={img01} alt="" />
        <img className="book-image" src={img02} alt="" />
        <img className="book-image" src={img03} alt="" />
        <img className="book-image" src={img04} alt="" />
      </Grid>
      <Grid>
        <Button
          variant="outlined"
          startIcon={<ArrowBackIosIcon />}
          onClick={() => navigation('/books')}
        >
          Back
        </Button>
      </Grid>
    </Grid>
  );
}
export default Calzino;
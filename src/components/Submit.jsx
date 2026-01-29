import { useFormStatus } from 'react-dom';

const Submit = () => {
  const { pending } = useFormStatus();
  return (
    <div className='actions'>
      <button type='submit' disabled={pending}>
        {pending ? 'Submitting ' : 'Submit'}
      </button>
    </div>
  );
};

export default Submit;
